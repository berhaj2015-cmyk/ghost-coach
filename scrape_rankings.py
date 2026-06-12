#!/usr/bin/env python3
import sys
import json
import random
import urllib.request
from html.parser import HTMLParser

# Simple HTML parser to scrape basic table structures if a URL is provided
class RankingsParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_table = False
        self.in_row = False
        self.in_cell = False
        self.current_row = []
        self.rows = []
        self.cell_data = ""

    def handle_starttag(self, tag, attrs):
        if tag == "table":
            self.in_table = True
        elif tag == "tr" and self.in_table:
            self.in_row = True
            self.current_row = []
        elif tag in ["td", "th"] and self.in_row:
            self.in_cell = True
            self.cell_data = ""

    def handle_data(self, data):
        if self.in_cell:
            self.cell_data += data.strip()

    def handle_endtag(self, tag):
        if tag == "td" or tag == "th":
            self.in_cell = False
            self.current_row.append(self.cell_data)
        elif tag == "tr" and self.in_row:
            self.in_row = False
            if self.current_row:
                self.rows.append(self.current_row)
        elif tag == "table":
            self.in_table = False

def generate_mock_data():
    """Generates 100 realistic Southern California girls soccer league club rankings listings."""
    clubs = [
        "San Diego Surf", "Slammers FC", "SoCal Blues", "Legends FC", "Beach FC", 
        "LAFC SoCal Youth", "Albion SC", "Rebels SC", "City SC Carlsbad", "LA Surf", 
        "Eagles SC", "Strikers FC", "West Coast FC", "FRAM FC", "Sporting California", 
        "Pateadores", "Arsenal FC", "Santa Barbara SC", "LA Breakers FC", "San Diego SC",
        "Pasadena Soccer Club", "FC Golden State", "CDA Slammers FC", "South Bay Surf",
        "Orange County Surf", "Crescenta Valley SC", "Ventura County Surf", "Inland Surf",
        "Irvine Lasers", "Tustin United SC"
    ]
    suffixes = [
        "ECNL G08", "ECNL G09", "ECNL-RL G08", "ECNL-RL G09", "DPL G08", "DPL G09", "Pre-ECNL G10", "EGSL G08", "National G08", "Academy G08"
    ]

    predefined = [
        {"name": "SoCal Blues ECNL G08", "state": "CA", "rating": 1490},
        {"name": "Apex Athletic G08", "state": "CA", "rating": 1450},
        {"name": "San Diego Surf ECNL G08", "state": "CA", "rating": 1420},
        {"name": "Legends FC ECNL G08", "state": "CA", "rating": 1380},
        {"name": "Beach FC ECNL G08", "state": "CA", "rating": 1350},
        {"name": "Slammers FC ECNL G08", "state": "CA", "rating": 1280}
    ]

    used_names = set(t["name"] for t in predefined)
    teams = []

    def build_team_dict(name, rating, idx):
        gp = random.randint(8, 12)
        w = random.randint(0, gp)
        d = random.randint(0, gp - w)
        l = gp - w - d

        # Heuristic to make records realistic relative to ELO rating
        if rating > 1400:
            w = max(w, gp - 3)
            l = gp - w - d
        elif rating < 1100:
            l = max(l, gp - 3)
            w = gp - l - d

        gf = w * random.randint(2, 3) + d
        ga = l * random.randint(1, 2) + d
        gd = gf - ga

        return {
            "id": f"scraped_{idx}",
            "rank": idx,
            "trend": random.randint(-2, 2),
            "name": name,
            "state": "CA",
            "rating": rating,
            "gp": gp,
            "record": f"{w}-{d}-{l}",
            "pts": w * 3 + d,
            "gd": gd
        }

    for idx, p in enumerate(predefined):
        teams.append(build_team_dict(p["name"], p["rating"], idx + 1))
        
    current_rating = 1270
    for i in range(7, 101):
        while True:
            name = f"{random.choice(clubs)} {random.choice(suffixes)}"
            if name not in used_names:
                used_names.add(name)
                break
        
        rating = current_rating
        current_rating = max(950, rating - random.randint(2, 8))
        teams.append(build_team_dict(name, rating, i))

    # Sort final list to ensure exact rank ordering
    teams.sort(key=lambda x: (-x["pts"], -x["gd"], -x["rating"]))
    for index, team in enumerate(teams):
        team["rank"] = index + 1
        
    return teams

def main():
    target_url = ""
    is_mock = False

    # Simple command line arguments parse
    if "--mock" in sys.argv:
        is_mock = True
    for arg in sys.argv:
        if arg.startswith("http://") or arg.startswith("https://"):
            target_url = arg

    data = None
    if target_url and not is_mock:
        print(f"[*] Attemping to scrape listings from: {target_url}...")
        try:
            req = urllib.request.Request(
                target_url, 
                headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
            )
            with urllib.request.urlopen(req, timeout=10) as response:
                html_content = response.read().decode('utf-8')
                
            parser = RankingsParser()
            parser.feed(html_content)
            
            print(f"[*] Parsed {len(parser.rows)} rows from HTML tables.")
            
            # Simple heuristic mapping for typical tables:
            # We look for rows that contain columns with numbers representing ranks and scores
            scraped_teams = []
            rank_counter = 1
            
            for row in parser.rows:
                # Filter out header rows or short rows
                if len(row) < 3:
                    continue
                
                # Check if first cell is a number (often the rank)
                try:
                    rank_val = int(row[0].strip().replace('.', ''))
                except ValueError:
                    continue
                
                # Check for item name and scores
                # We assume: Column 0: Rank, Column 1: Team Name/Item Name, Column 2: State/Score, etc.
                name_candidate = row[1].strip()
                if not name_candidate or name_candidate.lower() in ["team name", "club", "name"]:
                    continue
                
                # Safe defaults
                state = "US"
                rating = 1000
                gp = 10
                w, d, l = 5, 2, 3
                gd = 5
                
                # Try to extract details from remaining columns
                for col_idx, col in enumerate(row[2:]):
                    col_clean = col.strip()
                    # Look for 2 letter state
                    if len(col_clean) == 2 and col_clean.isupper() and state == "US":
                        state = col_clean
                    # Look for score/rating
                    elif col_clean.isdigit():
                        num_val = int(col_clean)
                        if num_val > 500: # rating
                            rating = num_val
                        elif num_val <= 30: # PTS or GP
                            gp = num_val

                scraped_teams.append({
                    "id": f"scraped_{rank_counter}",
                    "rank": rank_counter,
                    "trend": random.choice([-1, 0, 1]),
                    "name": name_candidate,
                    "state": state,
                    "rating": rating,
                    "gp": gp,
                    "record": f"{w}-{d}-{l}",
                    "pts": w * 3 + d,
                    "gd": gd
                })
                
                rank_counter += 1
                if rank_counter > 100:
                    break
                    
            if scraped_teams:
                data = scraped_teams
                print(f"[+] Scraping successful. Extracted {len(data)} team listings.")
            else:
                print("[-] Could not map HTML table structure to rankings format. Falling back to mock generator.")
                data = generate_mock_data()
        except Exception as e:
            print(f"[-] Scraper encountered an error: {e}. Falling back to mock generator.")
            data = generate_mock_data()
    else:
        print("[*] Running in mock generation mode (generating top 100 listings)...")
        data = generate_mock_data()

    # Save to rankings.json
    output_path = "rankings.json"
    try:
        with open(output_path, "w") as f:
            json.dump(data, f, indent=4)
        print(f"[+] Successfully wrote {len(data)} listings to: {output_path}")
    except Exception as e:
        print(f"[-] Failed to write to {output_path}: {e}")

if __name__ == "__main__":
    main()
