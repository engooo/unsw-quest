#!/usr/bin/env python3

import json
from argparse import ArgumentParser
import sys
from collections import defaultdict

def form_coord(lat, long):
  return {"latitude": lat, "longitude": long}

def get_coords(geometry):
  return [form_coord(point["lat"], point["lon"]) for point in geometry]

def get_type(tags):
  if (
    tags.get("landuse") == "grass" or
    tags.get("landuse") == "recreation_ground" or
    tags.get("leisure") == "grass" or
    tags.get("leisure") == "park"
  ):
    return "grass"
  else:
    return "building"

def run(data):
  locations_dict = {}

  for element in data.get("elements", []):
    tags = element.get("tags", {})
    coordinates = []
    holes = []

    if element.get("type") == "relation":
      for member in element.get('members'):
        member_coords = get_coords(member.get("geometry", []))
        role = member.get('role')
        if role == 'inner':
          # Holes are in a 2d array
          holes.append(member_coords)
        elif role == 'outer':
          # Coordinates are in one big array
          coordinates.extend(member_coords)
    else:
      coordinates = get_coords(element.get("geometry", []))
    
    lats = [c["latitude"] for c in coordinates]
    longs = [c["longitude"] for c in coordinates]
    avg_lat = sum(lats) / len(lats)
    avg_long = sum(longs) / len(longs)

    if "name" in tags and coordinates:
      name = tags["name"]
      if name in locations_dict:
        locations_dict[name]["coordinates"].extend(coordinates)
      else:
        locations_dict[name] = {
          "coordinates": coordinates,
          "holes": holes,
          "name": name,
          "type": get_type(tags),
          "center": form_coord(avg_lat, avg_long)
        }
  from pprint import pprint
  json.dump(list(locations_dict.values()), sys.stdout, indent=2)

parser = ArgumentParser()
parser.add_argument('infile', nargs='?')
args = parser.parse_args()

if args.infile:
  with open(args.infile, 'r') as fp:
    run(json.load(fp))
else:
  data = sys.stdin.read()
  print(data)
  