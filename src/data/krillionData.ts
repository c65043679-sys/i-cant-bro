export type KrillionTierPoints = 10 | 15 | 30 | 60 | 85 | 100;

export interface KrillionTierInfo {
  points: KrillionTierPoints;
  name: string;
  depthMeters: number;
  label: string;
  color: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
}

export const KRILLION_TIERS: Record<KrillionTierPoints, KrillionTierInfo> = {
  10: {
    points: 10,
    name: 'Plankton',
    depthMeters: 100,
    label: 'Most Obvious',
    color: '#94a3b8',
    bgClass: 'bg-slate-500/15',
    borderClass: 'border-slate-400/35',
    textClass: 'text-slate-300',
  },
  15: {
    points: 15,
    name: 'Surface',
    depthMeters: 150,
    label: 'Very Common',
    color: '#38bdf8',
    bgClass: 'bg-sky-500/15',
    borderClass: 'border-sky-400/35',
    textClass: 'text-sky-300',
  },
  30: {
    points: 30,
    name: 'Reef',
    depthMeters: 300,
    label: 'Popular Pick',
    color: '#2dd4bf',
    bgClass: 'bg-teal-500/15',
    borderClass: 'border-teal-400/35',
    textClass: 'text-teal-300',
  },
  60: {
    points: 60,
    name: 'Twilight',
    depthMeters: 600,
    label: 'Clever Recall',
    color: '#818cf8',
    bgClass: 'bg-indigo-500/15',
    borderClass: 'border-indigo-400/35',
    textClass: 'text-indigo-300',
  },
  85: {
    points: 85,
    name: 'Deep Cut',
    depthMeters: 850,
    label: 'Rare Answer',
    color: '#c084fc',
    bgClass: 'bg-purple-500/15',
    borderClass: 'border-purple-400/40',
    textClass: 'text-purple-300',
  },
  100: {
    points: 100,
    name: 'Abyssal',
    depthMeters: 1000,
    label: 'One in a Krillion',
    color: '#fbbf24',
    bgClass: 'bg-amber-500/20',
    borderClass: 'border-amber-400/55',
    textClass: 'text-amber-300',
  },
};

export interface KrillionAnswerEntry {
  answer: string;
  tier: KrillionTierPoints;
  aliases?: string[];
}

export interface KrillionPrompt {
  id: string;
  prompt: string;
  answers: KrillionAnswerEntry[];
}

export type KrillionModeId = 'classic' | 'minecraft' | 'fortnite' | 'roblox' | 'fnaf' | 'gaming';

export interface KrillionModeConfig {
  id: KrillionModeId;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  badgeText: string;
  prompts: KrillionPrompt[];
}

const a = (answer: string, tier: KrillionTierPoints, aliases?: string[]): KrillionAnswerEntry => ({
  answer,
  tier,
  aliases,
});

export const KRILLION_MODES: KrillionModeConfig[] = [
  {
    id: 'classic',
    title: 'Classic Krillion',
    subtitle: 'World, Science, Food & Pop Culture',
    description: 'General trivia across geography, nature, food, music, science, and everyday knowledge.',
    accent: '#0ea5e9',
    badgeText: 'Classic',
    prompts: [
      {
        id: 'cl-countries-europe',
        prompt: 'Name a country in Europe',
        answers: [
          a('France', 10), a('United Kingdom', 10, ['uk', 'england', 'britain', 'great britain', 'scotland', 'wales', 'northern ireland']), a('Germany', 10), a('Italy', 10), a('Spain', 10),
          a('Greece', 15), a('Portugal', 15), a('Netherlands', 15, ['holland', 'the netherlands']), a('Switzerland', 15), a('Sweden', 15), a('Poland', 15), a('Ireland', 15), a('Russia', 15),
          a('Norway', 30), a('Denmark', 30), a('Belgium', 30), a('Austria', 30), a('Finland', 30), a('Croatia', 30), a('Czechia', 30, ['czech republic']), a('Ukraine', 30), a('Turkey', 30, ['turkiye']),
          a('Hungary', 60), a('Romania', 60), a('Bulgaria', 60), a('Slovakia', 60), a('Slovenia', 60), a('Iceland', 60), a('Estonia', 60), a('Serbia', 60), a('Belarus', 60),
          a('Latvia', 85), a('Lithuania', 85), a('Luxembourg', 85), a('Malta', 85), a('Albania', 85), a('Montenegro', 85), a('Moldova', 85), a('Bosnia and Herzegovina', 85, ['bosnia', 'herzegovina']), a('Cyprus', 85),
          a('Andorra', 100), a('Liechtenstein', 100), a('San Marino', 100), a('Monaco', 100), a('North Macedonia', 100, ['macedonia']), a('Vatican City', 100, ['vatican', 'holy see']), a('Kosovo', 100),
        ],
      },
      {
        id: 'cl-countries-asia',
        prompt: 'Name a country in Asia',
        answers: [
          a('China', 10), a('Japan', 10), a('India', 10), a('South Korea', 10, ['korea', 'republic of korea']),
          a('Thailand', 15), a('Vietnam', 15, ['viet nam']), a('Philippines', 15, ['the philippines']), a('Indonesia', 15), a('Saudi Arabia', 15), a('North Korea', 15),
          a('Malaysia', 30), a('Singapore', 30), a('Pakistan', 30), a('Turkey', 30, ['turkiye']), a('Israel', 30), a('United Arab Emirates', 30, ['uae', 'dubai']), a('Iran', 30), a('Iraq', 30), a('Taiwan', 30),
          a('Cambodia', 60), a('Nepal', 60), a('Mongolia', 60), a('Bangladesh', 60), a('Sri Lanka', 60), a('Kazakhstan', 60), a('Jordan', 60), a('Afghanistan', 60), a('Syria', 60), a('Lebanon', 60),
          a('Laos', 85), a('Myanmar', 85, ['burma']), a('Oman', 85), a('Qatar', 85), a('Uzbekistan', 85), a('Armenia', 85), a('Georgia', 85), a('Yemen', 85), a('Kuwait', 85), a('Azerbaijan', 85), a('Bahrain', 85),
          a('Bhutan', 100), a('Brunei', 100), a('Maldives', 100), a('Kyrgyzstan', 100), a('Tajikistan', 100), a('Turkmenistan', 100), a('Timor-Leste', 100, ['east timor']), a('Palestine', 100),
        ],
      },
      {
        id: 'cl-countries-americas',
        prompt: 'Name a country in South America, Central America, or the Caribbean',
        answers: [
          a('Brazil', 10), a('Argentina', 10), a('Mexico', 10), a('Colombia', 10),
          a('Peru', 15), a('Chile', 15), a('Costa Rica', 15), a('Panama', 15), a('Cuba', 15), a('Jamaica', 15),
          a('Venezuela', 30), a('Ecuador', 30), a('Guatemala', 30), a('Uruguay', 30), a('Dominican Republic', 30), a('Bahamas', 30, ['the bahamas']),
          a('Bolivia', 60), a('Paraguay', 60), a('Honduras', 60), a('El Salvador', 60), a('Nicaragua', 60), a('Haiti', 60),
          a('Belize', 85), a('Guyana', 85), a('Trinidad and Tobago', 85, ['trinidad']), a('Barbados', 85), a('Aruba', 85),
          a('Suriname', 100), a('Saint Lucia', 100, ['st lucia']), a('Grenada', 100), a('Dominica', 100), a('Antigua and Barbuda', 100), a('Saint Kitts and Nevis', 100), a('Saint Vincent and the Grenadines', 100),
        ],
      },
      {
        id: 'cl-us-states',
        prompt: 'Name a U.S. State',
        answers: [
          a('California', 10, ['cali']), a('Texas', 10), a('New York', 10, ['ny']), a('Florida', 10),
          a('Illinois', 15), a('Hawaii', 15), a('Alaska', 15), a('Washington', 15), a('Georgia', 15), a('Ohio', 15), a('New Jersey', 15, ['nj']),
          a('Colorado', 30), a('Arizona', 30), a('Nevada', 30), a('Michigan', 30), a('Pennsylvania', 30, ['pa']), a('Virginia', 30), a('North Carolina', 30), a('Oregon', 30), a('Alabama', 30), a('Missouri', 30),
          a('Tennessee', 60), a('Massachusetts', 60, ['mass']), a('Wisconsin', 60), a('Minnesota', 60), a('Utah', 60), a('Indiana', 60), a('Louisiana', 60), a('Kentucky', 60), a('Maryland', 60), a('South Carolina', 60), a('Oklahoma', 60),
          a('Montana', 85), a('Idaho', 85), a('Maine', 85), a('Nebraska', 85), a('Kansas', 85), a('Iowa', 85), a('Arkansas', 85), a('New Mexico', 85), a('Connecticut', 85), a('Mississippi', 85), a('West Virginia', 85),
          a('Wyoming', 100), a('Vermont', 100), a('Delaware', 100), a('Rhode Island', 100), a('North Dakota', 100), a('South Dakota', 100), a('New Hampshire', 100),
        ],
      },
      {
        id: 'cl-capitals',
        prompt: 'Name a national capital city',
        answers: [
          a('Paris', 10), a('London', 10), a('Tokyo', 10), a('Washington, D.C.', 10, ['washington', 'washington dc', 'dc']),
          a('Rome', 15), a('Madrid', 15), a('Berlin', 15), a('Beijing', 15), a('Moscow', 15), a('Ottawa', 15), a('New Delhi', 15, ['delhi']),
          a('Seoul', 30), a('Cairo', 30), a('Athens', 30), a('Bangkok', 30), a('Mexico City', 30), a('Canberra', 30), a('Amsterdam', 30), a('Brussels', 30), a('Buenos Aires', 30), a('Copenhagen', 30),
          a('Lisbon', 60), a('Vienna', 60), a('Dublin', 60), a('Stockholm', 60), a('Oslo', 60), a('Prague', 60), a('Brasilia', 60), a('Warsaw', 60), a('Kyiv', 60, ['kiev']), a('Jakarta', 60), a('Manila', 60), a('Havana', 60), a('Santiago', 60), a('Bogota', 60), a('Ankara', 60), a('Riyadh', 60), a('Tehran', 60), a('Baghdad', 60), a('Bern', 60),
          a('Reykjavik', 85), a('Helsinki', 85), a('Budapest', 85), a('Nairobi', 85), a('Hanoi', 85), a('Wellington', 85), a('Lima', 85), a('Kuala Lumpur', 85), a('Bucharest', 85), a('Sofia', 85), a('Belgrade', 85), a('Zagreb', 85), a('Abu Dhabi', 85), a('Doha', 85), a('Taipei', 85), a('Pyongyang', 85), a('Kingston', 85), a('Quito', 85), a('Caracas', 85), a('Dhaka', 85), a('Kathmandu', 85), a('Islamabad', 85),
          a('Ulaanbaatar', 100), a('Thimphu', 100), a('Vaduz', 100), a('Astana', 100), a('Gaborone', 100), a('Tbilisi', 100), a('Valletta', 100), a('Tallinn', 100), a('Riga', 100), a('Vilnius', 100), a('Bratislava', 100), a('Ljubljana', 100), a('Muscat', 100), a('Baku', 100), a('Yerevan', 100), a('Addis Ababa', 100), a('Rabat', 100), a('Tunis', 100), a('Accra', 100),
        ],
      },
      {
        id: 'cl-pizza-toppings',
        prompt: 'Name a pizza topping',
        answers: [
          a('Pepperoni', 10), a('Cheese', 10, ['mozzarella', 'extra cheese', 'cheddar', 'parmesan']), a('Mushrooms', 10, ['mushroom']),
          a('Sausage', 15, ['italian sausage']), a('Bacon', 15, ['canadian bacon']), a('Ham', 15), a('Onions', 15, ['onion', 'red onion']), a('Pineapple', 15),
          a('Olives', 30, ['black olives', 'green olives']), a('Bell Peppers', 30, ['peppers', 'green peppers', 'red peppers']), a('Chicken', 30, ['bbq chicken', 'buffalo chicken']), a('Spinach', 30), a('Tomatoes', 30, ['tomato', 'cherry tomatoes']), a('Ground Beef', 30, ['beef']),
          a('Jalapenos', 60, ['jalapeno']), a('Basil', 60, ['fresh basil']), a('Anchovies', 60, ['anchovy']), a('Garlic', 60, ['roasted garlic']), a('Salami', 60), a('Meatballs', 60, ['meatball']), a('Feta', 60), a('Chorizo', 60), a('Corn', 60, ['sweet corn']), a('Broccoli', 60),
          a('Artichokes', 85, ['artichoke', 'artichoke hearts']), a('Arugula', 85, ['rocket']), a('Prosciutto', 85), a('Ricotta', 85), a('Goat Cheese', 85), a('Pesto', 85), a('Sun-Dried Tomatoes', 85), a('Pickles', 85), a('Shrimp', 85), a('Tuna', 85),
          a('Capers', 100), a('Truffle', 100, ['truffle oil', 'black truffle']), a('Fig', 100, ['figs']), a('Egg', 100), a('Clams', 100), a('Hot Honey', 100, ['jalapeno honey']), a('Eggplant', 100), a('Zucchini', 100), a('Soppressata', 100), a('Nduja', 100),
        ],
      },
      {
        id: 'cl-instruments',
        prompt: 'Name a musical instrument',
        answers: [
          a('Guitar', 10, ['electric guitar', 'acoustic guitar']), a('Piano', 10, ['keyboard', 'grand piano']), a('Drums', 10, ['drum', 'drum kit', 'snare drum']),
          a('Violin', 15), a('Flute', 15), a('Trumpet', 15), a('Saxophone', 15, ['sax']),
          a('Cello', 30), a('Clarinet', 30), a('Bass', 30, ['bass guitar', 'double bass', 'upright bass']), a('Trombone', 30), a('Harp', 30), a('Ukulele', 30, ['uke']), a('Recorder', 30), a('Tambourine', 30),
          a('Banjo', 60), a('Accordion', 60), a('Tuba', 60), a('French Horn', 60, ['horn']), a('Harmonica', 60), a('Xylophone', 60), a('Organ', 60, ['pipe organ']), a('Synthesizer', 60, ['synth']), a('Bongos', 60, ['bongo']), a('Triangle', 60), a('Maracas', 60), a('Cymbals', 60, ['cymbal']),
          a('Oboe', 85), a('Bassoon', 85), a('Mandolin', 85), a('Bagpipes', 85, ['bagpipe']), a('Marimba', 85), a('Sitar', 85), a('Viola', 85), a('Piccolo', 85), a('Kazoo', 85), a('Congas', 85, ['conga']), a('Steel Drum', 85, ['steelpan']), a('Cowbell', 85),
          a('Theremin', 100), a('Hurdy-Gurdy', 100, ['hurdy gurdy']), a('Harpsichord', 100), a('Didgeridoo', 100), a('Kalimba', 100), a('Ocarina', 100), a('Balalaika', 100), a('Lute', 100), a('Lyre', 100), a('Melodica', 100), a('Glockenspiel', 100), a('Vibraphone', 100), a('Cajon', 100), a('Shamisen', 100), a('Erhu', 100), a('Tabla', 100),
        ],
      },
      {
        id: 'cl-ocean-creatures',
        prompt: 'Name a sea or ocean creature',
        answers: [
          a('Shark', 10, ['great white shark', 'hammerhead shark', 'tiger shark', 'bull shark']), a('Whale', 10, ['blue whale', 'humpback whale', 'sperm whale']), a('Dolphin', 10), a('Fish', 10, ['goldfish', 'clownfish', 'salmon', 'tuna']),
          a('Octopus', 15, ['dumbo octopus']), a('Turtle', 15, ['sea turtle', 'leatherback turtle']), a('Crab', 15, ['hermit crab', 'king crab']), a('Jellyfish', 15), a('Starfish', 15, ['sea star']),
          a('Squid', 30, ['giant squid']), a('Lobster', 30), a('Seahorse', 30), a('Stingray', 30, ['manta ray', 'ray']), a('Seal', 30, ['sea lion']), a('Shrimp', 30, ['prawn', 'krill']), a('Clam', 30, ['clams']), a('Oyster', 30), a('Penguin', 30),
          a('Orca', 60, ['killer whale']), a('Eel', 60, ['moray eel', 'electric eel']), a('Swordfish', 60, ['marlin', 'sailfish']), a('Walrus', 60), a('Manatee', 60), a('Pufferfish', 60), a('Sea Otter', 60, ['otter']), a('Coral', 60), a('Mussel', 60), a('Scallop', 60),
          a('Narwhal', 85), a('Anglerfish', 85, ['angler fish']), a('Beluga', 85, ['beluga whale']), a('Barracuda', 85), a('Sea Urchin', 85, ['urchin']), a('Anemone', 85, ['sea anemone']), a('Cuttlefish', 85), a('Whale Shark', 85), a('Lionfish', 85), a('Flounder', 85), a('Sea Cucumber', 85),
          a('Coelacanth', 100), a('Nautilus', 100), a('Blobfish', 100), a('Vampire Squid', 100), a('Goblin Shark', 100), a('Mantis Shrimp', 100), a('Leafy Seadragon', 100), a('Sunfish', 100, ['mola mola']), a('Horseshoe Crab', 100), a('Dugong', 100), a('Plankton', 100), a('Barnacle', 100), a('Sea Snake', 100),
        ],
      },
      {
        id: 'cl-elements',
        prompt: 'Name an element on the Periodic Table',
        answers: [
          a('Oxygen', 10, ['o']), a('Hydrogen', 10, ['h']), a('Gold', 10, ['au']), a('Iron', 10, ['fe']),
          a('Carbon', 15, ['c']), a('Helium', 15, ['he']), a('Silver', 15, ['ag']), a('Nitrogen', 15, ['n']), a('Copper', 15, ['cu']),
          a('Sodium', 30, ['na']), a('Calcium', 30, ['ca']), a('Neon', 30, ['ne']), a('Uranium', 30, ['u']), a('Mercury', 30, ['hg']), a('Aluminum', 30, ['aluminium', 'al']), a('Zinc', 30, ['zn']), a('Nickel', 30, ['ni']), a('Lead', 30, ['pb']), a('Tin', 30, ['sn']), a('Chlorine', 30, ['cl']),
          a('Titanium', 60, ['ti']), a('Lithium', 60, ['li']), a('Potassium', 60, ['k']), a('Argon', 60, ['ar']), a('Cobalt', 60, ['co']), a('Platinum', 60, ['pt']), a('Magnesium', 60, ['mg']), a('Sulfur', 60, ['sulphur', 's']), a('Phosphorus', 60, ['p']), a('Fluorine', 60, ['f']), a('Silicon', 60, ['si']), a('Iodine', 60, ['i']), a('Plutonium', 60, ['pu']),
          a('Xenon', 85, ['xe']), a('Tungsten', 85, ['w']), a('Bismuth', 85, ['bi']), a('Gallium', 85, ['ga']), a('Krypton', 85, ['kr']), a('Cesium', 85, ['caesium', 'cs']), a('Boron', 85, ['b']), a('Chromium', 85, ['cr']), a('Manganese', 85, ['mn']), a('Arsenic', 85, ['as']), a('Bromine', 85, ['br']), a('Radon', 85, ['rn']), a('Radium', 85, ['ra']), a('Barium', 85, ['ba']), a('Palladium', 85, ['pd']),
          a('Molybdenum', 100, ['mo']), a('Technetium', 100, ['tc']), a('Yttrium', 100, ['y']), a('Oganesson', 100, ['og']), a('Astatine', 100, ['at']), a('Praseodymium', 100), a('Rhenium', 100), a('Beryllium', 100, ['be']), a('Vanadium', 100, ['v']), a('Scandium', 100, ['sc']), a('Selenium', 100, ['se']), a('Strontium', 100, ['sr']), a('Zirconium', 100, ['zr']), a('Cadmium', 100, ['cd']), a('Iridium', 100, ['ir']), a('Osmium', 100, ['os']), a('Polonium', 100, ['po']), a('Thorium', 100, ['th']), a('Einsteinium', 100, ['es']), a('Neodymium', 100, ['nd']),
        ],
      },
      {
        id: 'cl-ice-cream',
        prompt: 'Name an ice cream flavor',
        answers: [
          a('Vanilla', 10, ['french vanilla', 'vanilla bean']), a('Chocolate', 10, ['dark chocolate', 'milk chocolate']), a('Strawberry', 10),
          a('Mint Chocolate Chip', 15, ['mint chip', 'mint']), a('Cookies and Cream', 15, ['oreo', 'cookies n cream']), a('Cookie Dough', 15, ['chocolate chip cookie dough']), a('Chocolate Chip', 15),
          a('Rocky Road', 30), a('Butter Pecan', 30), a('Pistachio', 30), a('Neapolitan', 30), a('Coffee', 30, ['espresso', 'mocha']), a('Mango', 30), a('Banana', 30), a('Cherry', 30), a('Peanut Butter', 30),
          a('Salted Caramel', 60, ['caramel']), a('Birthday Cake', 60, ['cake batter']), a('Bubblegum', 60, ['bubble gum']), a('Cotton Candy', 60), a('Matcha', 60, ['green tea']), a('Lemon', 60), a('Raspberry', 60), a('Coconut', 60), a('Peach', 60), a('Pralines and Cream', 60),
          a('Moose Tracks', 85), a('Rum Raisin', 85), a('Black Cherry', 85), a('Superman', 85), a('Ube', 85), a('Tiramisu', 85), a('Hazelnut', 85), a('Blueberry', 85), a('Maple Walnut', 85), a('Peppermint', 85),
          a('Lavender Honey', 100, ['lavender']), a('Black Sesame', 100), a('Stracciatella', 100), a('Spumoni', 100), a('Teaberry', 100), a('Hokey Pokey', 100), a('Blue Moon', 100), a('Butterscotch', 100), a('Dulce de Leche', 100), a('Amaretto', 100),
        ],
      },
      {
        id: 'cl-board-games',
        prompt: 'Name a classic board game',
        answers: [
          a('Monopoly', 10), a('Chess', 10), a('Checkers', 10),
          a('Uno', 15), a('Scrabble', 15), a('Clue', 15, ['cluedo']), a('Life', 15, ['game of life', 'the game of life']), a('Jenga', 15),
          a('Risk', 30), a('Battleship', 30), a('Connect 4', 30, ['connect four']), a('Candy Land', 30), a('Sorry', 30), a('Catan', 30, ['settlers of catan']), a('Trouble', 30), a('Yahtzee', 30), a('Guess Who', 30),
          a('Chutes and Ladders', 60, ['snakes and ladders']), a('Trivial Pursuit', 60), a('Pictionary', 60), a('Ticket to Ride', 60), a('Operation', 60), a('Twister', 60), a('Scattergories', 60), a('Boggle', 60), a('Apples to Apples', 60), a('Codenames', 60),
          a('Backgammon', 85), a('Mancala', 85), a('Pandemic', 85), a('Stratego', 85), a('Othello', 85, ['reversi']), a('Carcassonne', 85), a('Dominion', 85), a('Azul', 85), a('Mouse Trap', 85), a('Hungry Hungry Hippos', 85),
          a('Parcheesi', 100), a('Go', 100), a('Twilight Imperium', 100), a('Agricola', 100), a('Shogi', 100), a('Mahjong', 100), a('Diplomacy', 100), a('Wingspan', 100), a('Terraforming Mars', 100), a('Gloomhaven', 100),
        ],
      },
      {
        id: 'cl-fast-food',
        prompt: 'Name a fast food chain',
        answers: [
          a("McDonald's", 10, ['mcdonalds', 'mickey ds']), a('Burger King', 10, ['bk']), a("Wendy's", 10, ['wendys']), a('Taco Bell', 10),
          a('KFC', 15, ['kentucky fried chicken']), a('Subway', 15), a('Chick-fil-A', 15, ['chick fil a', 'chickfila']), a('Pizza Hut', 15), a("Domino's", 15, ['dominos']),
          a('Chipotle', 30), a('Popeyes', 30), a('Sonic', 30, ['sonic drive in']), a("Arby's", 30, ['arbys']), a('Five Guys', 30), a('Panda Express', 30), a('Little Caesars', 30), a('Papa Johns', 30, ["papa john's"]), a('Dunkin', 30, ['dunkin donuts']), a('Starbucks', 30),
          a('In-N-Out', 60, ['in n out', 'in and out']), a('Jack in the Box', 60), a('Dairy Queen', 60, ['dq']), a("Raising Cane's", 60, ['canes', 'raising canes']), a('Whataburger', 60), a('Jimmy Johns', 60, ["jimmy john's"]), a('Jersey Mikes', 60, ["jersey mike's"]), a('Wingstop', 60), a('Panera Bread', 60, ['panera']),
          a("Culver's", 85, ['culvers']), a('Shake Shack', 85), a('Del Taco', 85), a('White Castle', 85), a("Carl's Jr", 85, ['hardees', 'carls jr']), a('Checkers', 85, ['rallys']), a('Qdoba', 85), a('Firehouse Subs', 85), a('Nandos', 85, ["nando's"]), a('Steak n Shake', 85),
          a('Bojangles', 100), a('Cook Out', 100, ['cookout']), a('Jollibee', 100), a("Portillo's", 100, ['portillos']), a('Wienerschnitzel', 100), a("Zaxby's", 100, ['zaxbys']), a('El Pollo Loco', 100), a('Churchs Chicken', 100, ["church's chicken"]), a('Tim Hortons', 100), a('Krystal', 100),
        ],
      },
      {
        id: 'cl-dog-breeds',
        prompt: 'Name a dog breed',
        answers: [
          a('Golden Retriever', 10, ['golden']), a('Labrador', 10, ['lab', 'labrador retriever']), a('German Shepherd', 10), a('Bulldog', 10, ['french bulldog', 'english bulldog', 'frenchie']),
          a('Poodle', 15, ['toy poodle', 'standard poodle']), a('Beagle', 15), a('Pug', 15), a('Husky', 15, ['siberian husky']), a('Chihuahua', 15), a('Pitbull', 15, ['pit bull']),
          a('Rottweiler', 30), a('Dachshund', 30, ['wiener dog']), a('Corgi', 30, ['pembroke welsh corgi']), a('Boxer', 30), a('Dalmatian', 30), a('Pomeranian', 30), a('Shih Tzu', 30), a('Yorkie', 30, ['yorkshire terrier']), a('Maltese', 30),
          a('Border Collie', 60, ['collie']), a('Doberman', 60, ['doberman pinscher']), a('Great Dane', 60), a('Shiba Inu', 60, ['shiba']), a('Australian Shepherd', 60, ['aussie']), a('Cocker Spaniel', 60), a('Boston Terrier', 60), a('Jack Russell', 60, ['jack russell terrier']), a('Schnauzer', 60), a('Chow Chow', 60),
          a('Samoyed', 85), a('Bernese Mountain Dog', 85), a('Akita', 85), a('Basset Hound', 85), a('Greyhound', 85), a('Whippet', 85), a('St. Bernard', 85, ['saint bernard']), a('Malamute', 85, ['alaskan malamute']), a('Weimaraner', 85), a('Cane Corso', 85),
          a('Borzoi', 100), a('Basenji', 100), a('Xoloitzcuintli', 100, ['xolo']), a('Komondor', 100), a('Saluki', 100), a('Puli', 100), a('Vizsla', 100), a('Rhodesian Ridgeback', 100), a('Papillon', 100), a('Schipperke', 100),
        ],
      },
      {
        id: 'cl-gemstones',
        prompt: 'Name a gemstone or crystal',
        answers: [
          a('Diamond', 10), a('Ruby', 10), a('Emerald', 10),
          a('Sapphire', 15), a('Amethyst', 15), a('Pearl', 15),
          a('Topaz', 30), a('Opal', 30), a('Jade', 30), a('Turquoise', 30), a('Quartz', 30, ['rose quartz', 'smoky quartz']), a('Amber', 30),
          a('Garnet', 60), a('Obsidian', 60), a('Onyx', 60), a('Aquamarine', 60), a('Peridot', 60), a('Agate', 60), a('Jasper', 60),
          a('Lapis Lazuli', 85, ['lapis']), a('Citrine', 85), a('Moonstone', 85), a('Malachite', 85), a('Tanzanite', 85), a('Tourmaline', 85), a('Zircon', 85), a('Tiger\'s Eye', 85, ['tigers eye']),
          a('Alexandrite', 100), a('Labradorite', 100), a('Moldavite', 100), a('Painite', 100), a('Rhodochrosite', 100), a('Beryl', 100), a('Spinel', 100), a('Sunstone', 100), a('Kunzite', 100), a('Carnelian', 100),
        ],
      },
      {
        id: 'cl-olympics',
        prompt: 'Name an Olympic sport',
        answers: [
          a('Swimming', 10), a('Basketball', 10), a('Soccer', 10, ['football']), a('Gymnastics', 10), a('Track and Field', 10, ['running', 'sprinting', 'athletics', 'track']),
          a('Tennis', 15), a('Volleyball', 15, ['beach volleyball']), a('Boxing', 15), a('Cycling', 15, ['bmx']), a('Golf', 15),
          a('Archery', 30), a('Fencing', 30), a('Rowing', 30), a('Wrestling', 30), a('Diving', 30), a('Skateboarding', 30), a('Figure Skating', 30), a('Skiing', 30, ['alpine skiing']), a('Snowboarding', 30), a('Ice Hockey', 30, ['hockey']),
          a('Badminton', 60), a('Table Tennis', 60, ['ping pong']), a('Water Polo', 60), a('Judo', 60), a('Curling', 60), a('Bobsled', 60, ['bobsleigh']), a('Weightlifting', 60), a('Surfing', 60), a('Sport Climbing', 60, ['climbing', 'rock climbing']), a('Rugby', 60, ['rugby sevens']),
          a('Equestrian', 85), a('Handball', 85), a('Taekwondo', 85), a('Synchronized Swimming', 85, ['artistic swimming']), a('Luge', 85), a('Biathlon', 85), a('Shooting', 85), a('Triathlon', 85), a('Sailing', 85), a('Speed Skating', 85),
          a('Modern Pentathlon', 100, ['pentathlon']), a('Skeleton', 100), a('Trampoline', 100), a('Race Walking', 100), a('Canoe Slalom', 100, ['canoeing', 'kayaking']), a('Breaking', 100, ['breakdancing']), a('Field Hockey', 100), a('Nordic Combined', 100),
        ],
      },
      {
        id: 'cl-superheroes',
        prompt: 'Name a Marvel or DC superhero',
        answers: [
          a('Spider-Man', 10, ['spiderman', 'miles morales']), a('Batman', 10), a('Superman', 10), a('Iron Man', 10),
          a('Captain America', 15), a('Thor', 15), a('Hulk', 15), a('Wonder Woman', 15), a('The Flash', 15, ['flash']),
          a('Black Panther', 30), a('Doctor Strange', 30, ['dr strange']), a('Wolverine', 30), a('Aquaman', 30), a('Deadpool', 30), a('Black Widow', 30), a('Robin', 30), a('Batgirl', 30), a('Supergirl', 30), a('Star-Lord', 30, ['star lord']),
          a('Green Lantern', 60), a('Ant-Man', 60, ['antman']), a('Scarlet Witch', 60, ['wanda']), a('Daredevil', 60), a('Hawkeye', 60), a('Cyborg', 60), a('Vision', 60), a('Captain Marvel', 60), a('Green Arrow', 60), a('Groot', 60), a('Rocket Raccoon', 60), a('Cyclops', 60), a('Storm', 60),
          a('Moon Knight', 85), a('Nightwing', 85), a('Martian Manhunter', 85), a('Silver Surfer', 85), a('Zatanna', 85), a('Shazam', 85), a('Falcon', 85), a('Winter Soldier', 85, ['bucky barnes']), a('Luke Cage', 85), a('Iron Fist', 85), a('Ghost Rider', 85), a('Blade', 85), a('Beast Boy', 85), a('Raven', 85), a('Starfire', 85),
          a('Blue Beetle', 100), a('Squirrel Girl', 100), a('Plastic Man', 100), a('Booster Gold', 100), a('Adam Warlock', 100), a('Beta Ray Bill', 100), a('Nova', 100), a('Sentry', 100), a('The Question', 100), a('Swamp Thing', 100), a('Doctor Fate', 100), a('Ms. Marvel', 100),
        ],
      },
      {
        id: 'cl-solar-system',
        prompt: 'Name a planet, moon, or dwarf planet in our Solar System',
        answers: [
          a('Earth', 10), a('Mars', 10), a('Jupiter', 10), a('Saturn', 10),
          a('Venus', 15), a('Mercury', 15), a('Neptune', 15), a('Uranus', 15), a('Pluto', 15),
          a('The Moon', 30, ['moon', 'luna']), a('Titan', 30), a('Europa', 30),
          a('Io', 60), a('Ganymede', 60), a('Phobos', 60), a('Eris', 60), a('Ceres', 60),
          a('Callisto', 85), a('Triton', 85), a('Enceladus', 85), a('Deimos', 85), a('Makemake', 85),
          a('Haumea', 100), a('Charon', 100), a('Iapetus', 100), a('Oberon', 100), a('Sedna', 100), a('Mimas', 100), a('Titania', 100), a('Rhea', 100), a('Dione', 100), a('Tethys', 100), a('Miranda', 100), a('Ariel', 100), a('Umbriel', 100), a('Orcus', 100),
        ],
      },
      {
        id: 'cl-fruits',
        prompt: 'Name a fruit',
        answers: [
          a('Apple', 10), a('Banana', 10), a('Orange', 10), a('Strawberry', 10),
          a('Grape', 15, ['grapes']), a('Watermelon', 15), a('Pineapple', 15), a('Mango', 15), a('Blueberry', 15),
          a('Peach', 30), a('Pear', 30), a('Cherry', 30), a('Kiwi', 30), a('Lemon', 30), a('Raspberry', 30), a('Lime', 30), a('Blackberry', 30), a('Tomato', 30), a('Avocado', 30),
          a('Pomegranate', 60), a('Papaya', 60), a('Plum', 60), a('Cantaloupe', 60), a('Coconut', 60), a('Apricot', 60), a('Grapefruit', 60), a('Tangerine', 60, ['mandarin', 'clementine']), a('Cranberry', 60), a('Nectarine', 60), a('Honeydew', 60),
          a('Dragon Fruit', 85, ['dragonfruit', 'pitaya']), a('Lychee', 85), a('Passion Fruit', 85), a('Guava', 85), a('Fig', 85), a('Starfruit', 85), a('Date', 85), a('Plantain', 85), a('Blood Orange', 85), a('Mulberry', 85),
          a('Durian', 100), a('Rambutan', 100), a('Mangosteen', 100), a('Jackfruit', 100), a('Persimmon', 100), a('Kumquat', 100), a('Soursop', 100), a('Pomelo', 100), a('Yuzu', 100), a('Quince', 100), a('Tamarind', 100), a('Cherimoya', 100), a('Acai', 100), a('Gooseberry', 100),
        ],
      },
      {
        id: 'cl-pasta',
        prompt: 'Name a type of pasta',
        answers: [
          a('Spaghetti', 10), a('Macaroni', 10), a('Penne', 10),
          a('Fettuccine', 15), a('Ravioli', 15), a('Lasagna', 15), a('Linguine', 15),
          a('Rigatoni', 30), a('Rotini', 30), a('Tortellini', 30), a('Fusilli', 30), a('Angel Hair', 30, ['capellini']), a('Bowtie', 30, ['farfalle']),
          a('Gnocchi', 60), a('Ziti', 60), a('Orzo', 60), a('Pappardelle', 60), a('Ramen', 60), a('Vermicelli', 60), a('Elbow Macaroni', 60),
          a('Tagliatelle', 85), a('Cannelloni', 85), a('Manicotti', 85), a('Bucatini', 85), a('Conchiglie', 85, ['shells']), a('Ditalini', 85),
          a('Orecchiette', 100), a('Cavatappi', 100), a('Gemelli', 100), a('Trofie', 100), a('Agnolotti', 100), a('Radiatori', 100), a('Campanelle', 100), a('Strozzapreti', 100),
        ],
      },
      {
        id: 'cl-mythology',
        prompt: 'Name a Greek, Roman, or Norse mythological figure',
        answers: [
          a('Zeus', 10, ['jupiter']), a('Thor', 10), a('Poseidon', 10, ['neptune']), a('Hades', 10, ['pluto']),
          a('Athena', 15, ['minerva']), a('Apollo', 15), a('Odin', 15), a('Loki', 15), a('Hercules', 15, ['heracles']),
          a('Ares', 30, ['mars']), a('Aphrodite', 30, ['venus']), a('Hermes', 30, ['mercury']), a('Artemis', 30, ['diana']), a('Medusa', 30), a('Achilles', 30), a('Odysseus', 30), a('Perseus', 30),
          a('Hera', 60, ['juno']), a('Hephaestus', 60, ['vulcan']), a('Persephone', 60), a('Dionysus', 60, ['bacchus']), a('Demeter', 60), a('Freya', 60), a('Valkyrie', 60), a('Icarus', 60), a('Minotaur', 60), a('Cerberus', 60), a('Pegasus', 60),
          a('Chronos', 85, ['kronos', 'saturn']), a('Thanatos', 85), a('Nyx', 85), a('Helios', 85), a('Fenrir', 85), a('Heimdall', 85), a('Baldur', 85), a('Hela', 85, ['hel']), a('Atlas', 85), a('Prometheus', 85), a('Hestia', 85), a('Eros', 85, ['cupid']),
          a('Hypnos', 100), a('Nemesis', 100), a('Hecate', 100), a('Jormungandr', 100), a('Tyr', 100), a('Morpheus', 100), a('Eris', 100), a('Ymir', 100), a('Freyr', 100), a('Frigg', 100), a('Selene', 100), a('Gaia', 100),
        ],
      },
      {
        id: 'cl-birds',
        prompt: 'Name a bird species',
        answers: [
          a('Eagle', 10, ['bald eagle', 'golden eagle']), a('Owl', 10, ['barn owl', 'snowy owl']), a('Robin', 10), a('Pigeon', 10, ['dove']),
          a('Hawk', 15, ['red tailed hawk']), a('Crow', 15), a('Penguin', 15, ['emperor penguin']), a('Parrot', 15, ['macaw']), a('Duck', 15, ['mallard']), a('Chicken', 15, ['rooster']),
          a('Flamingo', 30), a('Peacock', 30), a('Falcon', 30, ['peregrine falcon']), a('Hummingbird', 30), a('Raven', 30), a('Swan', 30), a('Seagull', 30, ['gull']), a('Sparrow', 30), a('Goose', 30), a('Turkey', 30),
          a('Pelican', 60), a('Toucan', 60), a('Woodpecker', 60), a('Blue Jay', 60), a('Cardinal', 60), a('Ostrich', 60), a('Emu', 60), a('Stork', 60), a('Crane', 60), a('Canary', 60), a('Finch', 60),
          a('Albatross', 85), a('Puffin', 85), a('Kingfisher', 85), a('Vulture', 85, ['condor']), a('Heron', 85), a('Cockatoo', 85), a('Magpie', 85), a('Oriole', 85), a('Wren', 85), a('Starling', 85), a('Loon', 85),
          a('Shoebill', 100), a('Cassowary', 100), a('Kakapo', 100), a('Secretary Bird', 100), a('Hoopoe', 100), a('Quetzal', 100), a('Kiwi', 100), a('Kookaburra', 100), a('Lyrebird', 100), a('Osprey', 100), a('Peregrine', 100),
        ],
      },
      {
        id: 'cl-wild-cats',
        prompt: 'Name a wild cat species',
        answers: [
          a('Lion', 10, ['african lion', 'asiatic lion']), a('Tiger', 10, ['bengal tiger', 'sumatran tiger']), a('Cheetah', 10),
          a('Leopard', 15, ['african leopard', 'amur leopard']), a('Jaguar', 15), a('Panther', 15, ['black panther', 'florida panther']),
          a('Cougar', 30, ['puma', 'mountain lion']), a('Snow Leopard', 30), a('Lynx', 30, ['eurasian lynx', 'canada lynx']),
          a('Bobcat', 60), a('Ocelot', 60), a('Clouded Leopard', 60), a('Siberian Tiger', 60, ['amur tiger']), a('Serval', 60),
          a('Caracal', 85), a('Iberian Lynx', 85), a('Wildcat', 85, ['scottish wildcat', 'african wildcat', 'european wildcat']), a('Jungle Cat', 85), a('Leopard Cat', 85),
          a("Pallas's Cat", 100, ['manul', 'pallas cat']), a('Margay', 100), a('Jaguarundi', 100), a('Sand Cat', 100), a('Fishing Cat', 100), a('Black-Footed Cat', 100), a('Oncilla', 100), a('Rusty-Spotted Cat', 100), a('Geoffroy Cat', 100, ["geoffroy's cat"]), a('Kodkod', 100), a('Andean Mountain Cat', 100), a('Marbled Cat', 100), a('Borneo Bay Cat', 100),
        ],
      },
      {
        id: 'cl-cheese',
        prompt: 'Name a type of cheese',
        answers: [
          a('Cheddar', 10), a('Mozzarella', 10), a('American', 10, ['american cheese']),
          a('Parmesan', 15, ['parmigiano reggiano']), a('Swiss', 15), a('Pepper Jack', 15), a('Provolone', 15), a('Cream Cheese', 15),
          a('Gouda', 30), a('Brie', 30), a('Feta', 30), a('Blue Cheese', 30, ['bleu cheese']), a('Monterey Jack', 30), a('Cottage Cheese', 30), a('String Cheese', 30),
          a('Ricotta', 60), a('Goat Cheese', 60, ['chevre']), a('Colby Jack', 60, ['colby']), a('Muenster', 60), a('Havarti', 60), a('Cheddar Jack', 60), a('Queso Fresco', 60),
          a('Gruyere', 85), a('Camembert', 85), a('Gorgonzola', 85), a('Manchego', 85), a('Asiago', 85), a('Fontina', 85), a('Edam', 85), a('Emmental', 85),
          a('Halloumi', 100), a('Burrata', 100), a('Roquefort', 100), a('Paneer', 100), a('Raclette', 100), a('Mascarpone', 100), a('Pecorino Romano', 100, ['pecorino']), a('Stilton', 100), a('Cotija', 100), a('Limburger', 100),
        ],
      },
      {
        id: 'cl-car-brands',
        prompt: 'Name a car brand or automaker',
        answers: [
          a('Toyota', 10), a('Ford', 10), a('Honda', 10), a('Chevrolet', 10, ['chevy']),
          a('BMW', 15), a('Mercedes-Benz', 15, ['mercedes']), a('Tesla', 15), a('Nissan', 15), a('Jeep', 15),
          a('Audi', 30), a('Volkswagen', 30, ['vw']), a('Hyundai', 30), a('Kia', 30), a('Subaru', 30), a('Porsche', 30), a('GMC', 30), a('Cadillac', 30), a('Ram', 30),
          a('Ferrari', 60), a('Lamborghini', 60, ['lambo']), a('Mazda', 60), a('Volvo', 60), a('Lexus', 60), a('Dodge', 60), a('Buick', 60), a('Chrysler', 60), a('Acura', 60), a('Infiniti', 60), a('Land Rover', 60, ['range rover']), a('Mini', 60), a('Mitsubishi', 60),
          a('McLaren', 85), a('Bugatti', 85), a('Aston Martin', 85), a('Alfa Romeo', 85), a('Maserati', 85), a('Rivian', 85), a('Bentley', 85), a('Rolls-Royce', 85, ['rolls royce']), a('Jaguar', 85), a('Lincoln', 85), a('Genesis', 85), a('Fiat', 85),
          a('Koenigsegg', 100), a('Pagani', 100), a('Polestar', 100), a('Lucid', 100), a('Lotus', 100), a('Morgan', 100), a('Rimac', 100), a('Suzuki', 100), a('Peugeot', 100), a('Renault', 100), a('Skoda', 100), a('Saab', 100),
        ],
      },
      {
        id: 'cl-dinosaurs',
        prompt: 'Name a dinosaur or prehistoric creature',
        answers: [
          a('Tyrannosaurus Rex', 10, ['t rex', 'trex', 't-rex', 'tyrannosaurus']), a('Triceratops', 10), a('Velociraptor', 10, ['raptor']),
          a('Stegosaurus', 15), a('Pterodactyl', 15, ['pteranodon']), a('Brachiosaurus', 15), a('Woolly Mammoth', 15, ['mammoth']), a('Saber-Toothed Tiger', 15, ['smilodon']),
          a('Spinosaurus', 30), a('Ankylosaurus', 30), a('Brontosaurus', 30), a('Allosaurus', 30), a('Megalodon', 30),
          a('Diplodocus', 60), a('Parasaurolophus', 60), a('Pachycephalosaurus', 60), a('Mosasaurus', 60), a('Plesiosaurus', 60), a('Dimetrodon', 60),
          a('Iguanodon', 85), a('Carnotaurus', 85), a('Dilophosaurus', 85), a('Compsognathus', 85), a('Gallimimus', 85), a('Apatosaurus', 85), a('Utahraptor', 85),
          a('Therizinosaurus', 100), a('Quetzalcoatlus', 100), a('Baryonyx', 100), a('Archaeopteryx', 100), a('Giganotosaurus', 100), a('Deinonychus', 100), a('Dunkleosteus', 100), a('Trilobite', 100), a('Argentinosaurus', 100),
        ],
      },
      {
        id: 'cl-languages',
        prompt: 'Name a spoken world language',
        answers: [
          a('English', 10), a('Spanish', 10), a('French', 10), a('Mandarin', 10, ['chinese', 'cantonese']),
          a('German', 15), a('Japanese', 15), a('Italian', 15), a('Arabic', 15),
          a('Portuguese', 30), a('Russian', 30), a('Korean', 30), a('Hindi', 30), a('Sign Language', 30, ['asl']),
          a('Dutch', 60), a('Swedish', 60), a('Turkish', 60), a('Greek', 60), a('Polish', 60), a('Vietnamese', 60), a('Ukrainian', 60), a('Urdu', 60), a('Bengali', 60), a('Punjabi', 60), a('Persian', 60, ['farsi']),
          a('Swahili', 85), a('Thai', 85), a('Tagalog', 85, ['filipino']), a('Hebrew', 85), a('Norwegian', 85), a('Finnish', 85), a('Danish', 85), a('Czech', 85), a('Romanian', 85), a('Hungarian', 85), a('Indonesian', 85), a('Malay', 85),
          a('Icelandic', 100), a('Basque', 100), a('Welsh', 100), a('Zulu', 100), a('Quechua', 100), a('Estonian', 100), a('Mongolian', 100), a('Irish', 100, ['gaelic']), a('Catalan', 100), a('Tamil', 100), a('Telugu', 100), a('Amharic', 100),
        ],
      },
      {
        id: 'cl-desserts',
        prompt: 'Name a dessert or sweet pastry',
        answers: [
          a('Ice Cream', 10), a('Cake', 10, ['chocolate cake', 'birthday cake', 'red velvet cake']), a('Cookie', 10, ['cookies', 'chocolate chip cookie']), a('Brownie', 10, ['brownies']),
          a('Donut', 15, ['doughnut']), a('Cupcake', 15), a('Pie', 15, ['apple pie', 'pumpkin pie', 'cherry pie', 'pecan pie']), a('Cheesecake', 15),
          a('Croissant', 30), a('Muffin', 30), a('Cinnamon Roll', 30), a('Pudding', 30), a('Fudge', 30), a('Milkshake', 30), a('Sundae', 30), a('Gelato', 30), a('Waffle', 30),
          a('Tiramisu', 60), a('Macaron', 60, ['macarons']), a('Churro', 60, ['churros']), a('Eclair', 60), a('Creme Brulee', 60), a('Sorbet', 60), a('Cobbler', 60, ['peach cobbler']), a('Crepe', 60), a('Scone', 60), a('Tart', 60),
          a('Baklava', 85), a('Cannoli', 85), a('Panna Cotta', 85), a('Profiterole', 85), a('Mochi', 85), a('Beignet', 85), a('Strudel', 85), a('Biscotti', 85), a('Flan', 85),
          a('Mille-Feuille', 100, ['mille feuille']), a('Kouign-Amann', 100), a('Pavlova', 100), a('Tres Leches', 100), a('Galette', 100), a('Clafoutis', 100), a('Affogato', 100), a('Souffle', 100), a('Brioche', 100),
        ],
      },
      {
        id: 'cl-candy',
        prompt: 'Name a candy or chocolate bar brand',
        answers: [
          a('Snickers', 10), a('M&Ms', 10, ['mms', 'm and ms']), a('Skittles', 10), a("Hershey's", 10, ['hersheys', 'hershey']),
          a("Reese's", 15, ['reeses', 'reeses cups', 'reeses pieces']), a('KitKat', 15, ['kit kat']), a('Twix', 15), a('Starburst', 15),
          a('Sour Patch Kids', 30), a('Milky Way', 30), a('3 Musketeers', 30, ['three musketeers']), a('Butterfinger', 30), a('Jolly Rancher', 30), a('Twizzlers', 30), a('Gummy Bears', 30, ['haribo']), a('Swedish Fish', 30), a('Maltesers', 30),
          a('Toblerone', 60), a('Nerds', 60), a('Airheads', 60), a('Crunch', 60, ['nestle crunch']), a('Almond Joy', 60), a('Mounds', 60), a('Baby Ruth', 60), a('Milk Duds', 60), a('Junior Mints', 60), a('Mike and Ike', 60), a('Lindt', 60),
          a('PayDay', 85), a('100 Grand', 85), a('Heath', 85, ['heath bar']), a('Smarties', 85), a('Whoppers', 85), a('York Peppermint Pattie', 85, ['york']), a('Laffy Taffy', 85), a('Rolo', 85), a('Tootsie Roll', 85), a('Mr. Goodbar', 85),
          a('Charleston Chew', 100), a('Zagnut', 100), a('Mallo Cup', 100), a('Ritter Sport', 100), a('Abba-Zaba', 100), a('Chunky', 100), a('Take 5', 100), a('Bit-O-Honey', 100), a('Zero Bar', 100),
        ],
      },
      {
        id: 'cl-sodas',
        prompt: 'Name a soda or soft drink brand',
        answers: [
          a('Coca-Cola', 10, ['coke', 'coca cola', 'diet coke']), a('Pepsi', 10), a('Sprite', 10),
          a('Dr Pepper', 15, ['doctor pepper']), a('Fanta', 15), a('Mountain Dew', 15, ['mtn dew']), a('Root Beer', 15, ['a&w', 'mug', 'barqs']),
          a('7Up', 30, ['seven up']), a('Ginger Ale', 30, ['canada dry', 'schweppes']), a('Sierra Mist', 30, ['starry']), a('Sunkist', 30), a('Orange Soda', 30),
          a('Crush', 60, ['orange crush']), a('Cream Soda', 60), a('Mello Yello', 60), a('Surge', 60), a('Fresca', 60), a('Cherry Coke', 60), a('Baja Blast', 60),
          a('Mr. Pibb', 85, ['pibb xtra', 'pibb']), a('Cheerwine', 85), a('Squirt', 85), a('Big Red', 85), a('RC Cola', 85, ['royal crown']), a('Grape Crush', 85), a('Saranac', 85),
          a('Moxie', 100), a('Vernors', 100), a('Inca Kola', 100), a('Irn-Bru', 100, ['irn bru']), a('Jarritos', 100), a('Faygo', 100), a('Jones Soda', 100), a('Guarana Antarctica', 100),
        ],
      },
      {
        id: 'cl-animated-movies',
        prompt: 'Name a famous animated movie',
        answers: [
          a('Toy Story', 10), a('Finding Nemo', 10), a('Frozen', 10), a('Shrek', 10),
          a('The Lion King', 15, ['lion king']), a('Cars', 15), a('The Incredibles', 15, ['incredibles']), a('Monsters, Inc.', 15, ['monsters inc']), a('Despicable Me', 15, ['minions']), a('Kung Fu Panda', 15),
          a('Up', 30), a('Ratatouille', 30), a('WALL-E', 30, ['wall e']), a('Inside Out', 30), a('Spider-Man: Into the Spider-Verse', 30, ['into the spider verse', 'spider verse', 'across the spider verse']), a('Aladdin', 30), a('Mulan', 30), a('Tangled', 30), a('Madagascar', 30), a('Ice Age', 30), a('The Super Mario Bros. Movie', 30, ['mario movie']),
          a('Coco', 60), a('Moana', 60), a('How to Train Your Dragon', 60), a('Megamind', 60), a('Zootopia', 60), a('Big Hero 6', 60), a('Brave', 60), a('Soul', 60), a('Encanto', 60), a('Puss in Boots', 60, ['the last wish']), a('The Lego Movie', 60, ['lego movie']), a('Beauty and the Beast', 60), a('Lilo & Stitch', 60),
          a('Spirited Away', 85), a('The Iron Giant', 85, ['iron giant']), a('Coraline', 85), a('Fantastic Mr. Fox', 85), a('Treasure Planet', 85), a('My Neighbor Totoro', 85, ['totoro']), a('Your Name', 85), a('Akira', 85), a('Nightmare Before Christmas', 85), a('Atlantis', 85),
          a('Kubo and the Two Strings', 100), a('The Secret of NIMH', 100), a('Klaus', 100), a('Song of the Sea', 100), a('9', 100), a('Persepolis', 100), a('Wolfwalkers', 100), a('Princess Mononoke', 100), a('Iron Giant', 100), a('Rango', 100),
        ],
      },
      {
        id: 'cl-landmarks',
        prompt: 'Name a famous world landmark or monument',
        answers: [
          a('Eiffel Tower', 10), a('Statue of Liberty', 10), a('Great Wall of China', 10, ['great wall']),
          a('Pyramids of Giza', 15, ['great pyramid', 'pyramids', 'sphinx']), a('Colosseum', 15), a('Big Ben', 15), a('Taj Mahal', 15),
          a('Mount Rushmore', 30), a('Golden Gate Bridge', 30), a('Sydney Opera House', 30), a('Leaning Tower of Pisa', 30, ['tower of pisa']), a('Stonehenge', 30), a('White House', 30), a('Hollywood Sign', 30),
          a('Machu Picchu', 60), a('Christ the Redeemer', 60), a('Acropolis', 60, ['parthenon']), a('Burj Khalifa', 60), a('Empire State Building', 60), a('Lincoln Memorial', 60), a('Mount Fuji', 60), a('Niagara Falls', 60), a('Grand Canyon', 60), a('Louvre', 60),
          a('Angkor Wat', 85), a('Petra', 85), a('Sagrada Familia', 85), a('Alhambra', 85), a('Chichen Itza', 85), a('Notre-Dame', 85, ['notre dame']), a('Trevi Fountain', 85), a('Brandenburg Gate', 85), a('Space Needle', 85), a('St. Basil\'s Cathedral', 85),
          a('Hagia Sophia', 100), a('Mont Saint-Michel', 100), a('Neuschwanstein Castle', 100), a('Borobudur', 100), a('Moai', 100, ['easter island statues']), a('Petronas Towers', 100), a('CN Tower', 100), a('Gateway Arch', 100),
        ],
      },
      {
        id: 'cl-weather',
        prompt: 'Name a weather phenomenon or type of storm',
        answers: [
          a('Rain', 10, ['rainstorm', 'drizzle']), a('Snow', 10, ['snowstorm']), a('Thunderstorm', 10, ['lightning', 'thunder']),
          a('Tornado', 15, ['twister']), a('Hurricane', 15), a('Blizzard', 15), a('Fog', 15, ['mist']), a('Wind', 15, ['windstorm']),
          a('Hail', 30, ['hailstorm']), a('Typhoon', 30), a('Rainbow', 30), a('Drought', 30), a('Heatwave', 30), a('Flood', 30, ['flash flood']), a('Frost', 30),
          a('Monsoon', 60), a('Cyclone', 60), a('Sleet', 60), a('Sandstorm', 60, ['dust storm']), a('Aurora Borealis', 60, ['northern lights', 'aurora']), a('Dust Devil', 60), a('Ice Storm', 60),
          a('Waterspout', 85), a('Freezing Rain', 85), a('Derecho', 85), a('Microburst', 85), a('Haboob', 85), a('Squall', 85), a('Nor\'easter', 85, ['noreaster']),
          a('Ball Lightning', 100), a('Thundersnow', 100), a('Fire Whirl', 100, ['firenado']), a('Virga', 100), a('Sun Dog', 100), a("St. Elmo's Fire", 100), a('Graupel', 100), a('Supercell', 100),
        ],
      },
      {
        id: 'cl-trees',
        prompt: 'Name a species of tree',
        answers: [
          a('Oak', 10), a('Pine', 10), a('Maple', 10),
          a('Palm', 15, ['palm tree', 'coconut palm']), a('Birch', 15), a('Apple Tree', 15), a('Willow', 15, ['weeping willow']),
          a('Redwood', 30), a('Cedar', 30), a('Spruce', 30), a('Cherry Blossom', 30, ['sakura', 'cherry tree']), a('Banyan', 30), a('Fir', 30, ['douglas fir']), a('Evergreen', 30), a('Christmas Tree', 30),
          a('Sequoia', 60), a('Aspen', 60), a('Mahogany', 60), a('Cypress', 60), a('Eucalyptus', 60), a('Magnolia', 60), a('Walnut', 60), a('Chestnut', 60), a('Elm', 60), a('Ash', 60), a('Olive Tree', 60),
          a('Baobab', 85), a('Sycamore', 85), a('Poplar', 85), a('Hickory', 85), a('Juniper', 85), a('Acacia', 85), a('Beech', 85), a('Hemlock', 85), a('Mangrove', 85), a('Dogwood', 85),
          a('Ginkgo', 100), a('Monkey Puzzle', 100), a('Balsa', 100), a('Dragon Blood Tree', 100), a('Bristlecone Pine', 100), a('Yew', 100), a('Teak', 100), a('Jacaranda', 100), a('Joshua Tree', 100),
        ],
      },
      {
        id: 'cl-insects',
        prompt: 'Name an insect, bug, or arachnid',
        answers: [
          a('Ant', 10, ['fire ant']), a('Bee', 10, ['honeybee', 'bumblebee']), a('Butterfly', 10, ['monarch butterfly']), a('Spider', 10, ['black widow']),
          a('Mosquito', 15), a('Fly', 15, ['housefly', 'fruit fly']), a('Ladybug', 15), a('Wasp', 15), a('Grasshopper', 15),
          a('Dragonfly', 30), a('Beetle', 30), a('Cockroach', 30, ['roach']), a('Caterpillar', 30), a('Scorpion', 30), a('Moth', 30), a('Worm', 30, ['earthworm']), a('Flea', 30), a('Tick', 30),
          a('Praying Mantis', 60, ['mantis']), a('Firefly', 60, ['lightning bug']), a('Cricket', 60), a('Centipede', 60), a('Tarantula', 60), a('Millipede', 60), a('Locust', 60), a('Daddy Longlegs', 60),
          a('Cicada', 85), a('Termite', 85), a('Hornet', 85, ['murder hornet']), a('Stick Bug', 85, ['walking stick']), a('Weevil', 85), a('Stink Bug', 85), a('June Bug', 85), a('Gnat', 85), a('Earwig', 85),
          a('Atlas Moth', 100), a('Hercules Beetle', 100), a('Bombardier Beetle', 100), a('Silverfish', 100), a('Mayfly', 100), a('Katydid', 100), a('Aphid', 100), a('Dung Beetle', 100), a('Tsetse Fly', 100),
        ],
      },
      {
        id: 'cl-nba-teams',
        prompt: 'Name an NBA basketball team',
        answers: [
          a('Los Angeles Lakers', 10, ['lakers', 'la lakers']), a('Boston Celtics', 10, ['celtics']), a('Golden State Warriors', 10, ['warriors']), a('Chicago Bulls', 10, ['bulls']),
          a('Miami Heat', 15, ['heat']), a('Brooklyn Nets', 15, ['nets']), a('New York Knicks', 15, ['knicks']), a('Milwaukee Bucks', 15, ['bucks']),
          a('Denver Nuggets', 30, ['nuggets']), a('Dallas Mavericks', 30, ['mavericks', 'mavs']), a('Phoenix Suns', 30, ['suns']), a('Philadelphia 76ers', 30, ['76ers', 'sixers']), a('San Antonio Spurs', 30, ['spurs']),
          a('Cleveland Cavaliers', 60, ['cavaliers', 'cavs']), a('Oklahoma City Thunder', 60, ['thunder', 'okc']), a('Toronto Raptors', 60, ['raptors']), a('Houston Rockets', 60, ['rockets']), a('LA Clippers', 60, ['clippers', 'los angeles clippers']), a('Atlanta Hawks', 60, ['hawks']),
          a('Minnesota Timberwolves', 85, ['timberwolves', 'wolves']), a('Sacramento Kings', 85, ['kings']), a('Indiana Pacers', 85, ['pacers']), a('Portland Trail Blazers', 85, ['trail blazers', 'blazers']), a('Orlando Magic', 85, ['magic']),
          a('Charlotte Hornets', 100, ['hornets']), a('Utah Jazz', 100, ['jazz']), a('Memphis Grizzlies', 100, ['grizzlies']), a('New Orleans Pelicans', 100, ['pelicans']), a('Detroit Pistons', 100, ['pistons']), a('Washington Wizards', 100, ['wizards']),
        ],
      },
      {
        id: 'cl-nfl-teams',
        prompt: 'Name an NFL football team',
        answers: [
          a('Kansas City Chiefs', 10, ['chiefs']), a('Dallas Cowboys', 10, ['cowboys']), a('New England Patriots', 10, ['patriots']),
          a('Green Bay Packers', 15, ['packers']), a('San Francisco 49ers', 15, ['49ers', 'niners']), a('Philadelphia Eagles', 15, ['eagles']), a('Pittsburgh Steelers', 15, ['steelers']),
          a('Buffalo Bills', 30, ['bills']), a('Baltimore Ravens', 30, ['ravens']), a('Detroit Lions', 30, ['lions']), a('Miami Dolphins', 30, ['dolphins']), a('New York Giants', 30, ['giants']), a('New York Jets', 30, ['jets']),
          a('Cincinnati Bengals', 60, ['bengals']), a('Seattle Seahawks', 60, ['seahawks']), a('Minnesota Vikings', 60, ['vikings']), a('Las Vegas Raiders', 60, ['raiders']), a('Chicago Bears', 60, ['bears']), a('Los Angeles Chargers', 60, ['chargers', 'la chargers']),
          a('Houston Texans', 85, ['texans']), a('Denver Broncos', 85, ['broncos']), a('Tampa Bay Buccaneers', 85, ['buccaneers', 'bucs']), a('Los Angeles Rams', 85, ['rams', 'la rams']), a('New Orleans Saints', 85, ['saints']), a('Atlanta Falcons', 85, ['falcons']), a('Indianapolis Colts', 85, ['colts']),
          a('Jacksonville Jaguars', 100, ['jaguars', 'jags']), a('Tennessee Titans', 100, ['titans']), a('Arizona Cardinals', 100, ['cardinals']), a('Carolina Panthers', 100, ['panthers']), a('Cleveland Browns', 100, ['browns']), a('Washington Commanders', 100, ['commanders']),
        ],
      },
      {
        id: 'cl-music-genres',
        prompt: 'Name a music genre or style',
        answers: [
          a('Pop', 10, ['kpop', 'k-pop', 'jpop']), a('Rock', 10, ['classic rock', 'hard rock', 'alternative rock']), a('Hip Hop', 10, ['rap', 'trap']), a('Country', 10),
          a('Jazz', 15), a('Classical', 15), a('EDM', 15, ['electronic', 'house']), a('R&B', 15, ['rnb']),
          a('Metal', 30, ['heavy metal', 'death metal']), a('Indie', 30, ['indie rock']), a('Reggae', 30), a('Blues', 30), a('Punk', 30, ['punk rock']), a('Alternative', 30, ['alt rock']), a('Lo-fi', 30, ['lofi']),
          a('Folk', 60), a('Soul', 60), a('Funk', 60), a('Dubstep', 60), a('Disco', 60), a('Techno', 60), a('Grunge', 60), a('Gospel', 60), a('Opera', 60), a('Salsa', 60), a('Reggaeton', 60),
          a('Synthwave', 85), a('Bluegrass', 85), a('Ska', 85), a('Bossa Nova', 85), a('Ambient', 85), a('Drum and Bass', 85, ['dnb']), a('Trance', 85), a('Swing', 85),
          a('Shoegaze', 100), a('Chiptune', 100), a('Vaporwave', 100), a('Zydeco', 100), a('Math Rock', 100), a('Afrobeat', 100), a('Post-Rock', 100), a('Baroque', 100),
        ],
      },
      {
        id: 'cl-space',
        prompt: 'Name something found in outer space',
        answers: [
          a('Star', 10, ['stars', 'sun']), a('Moon', 10, ['moons']), a('Planet', 10, ['planets', 'earth', 'mars', 'jupiter', 'saturn']),
          a('Black Hole', 15), a('Asteroid', 15, ['asteroids', 'asteroid belt']), a('Comet', 15), a('Galaxy', 15, ['milky way', 'andromeda']),
          a('Meteor', 30, ['meteorite', 'meteoroid', 'shooting star']), a('Nebula', 30), a('Satellite', 30, ['iss', 'space station', 'hubble', 'james webb']), a('Supernova', 30), a('Rocket', 30, ['spaceship', 'spacecraft', 'space shuttle']), a('Solar System', 30), a('Astronaut', 30),
          a('Constellation', 60), a('Dwarf Planet', 60, ['pluto', 'ceres', 'eris']), a('Exoplanet', 60), a('Solar Wind', 60), a('Wormhole', 60), a('Radiation', 60, ['cosmic rays']), a('Space Debris', 60, ['space junk']), a('Orbit', 60), a('Vacuum', 60), a('Gas Giant', 60),
          a('Pulsar', 85), a('Quasar', 85), a('White Dwarf', 85), a('Red Giant', 85), a('Red Dwarf', 85), a('Brown Dwarf', 85), a('Kuiper Belt', 85), a('Neutron Star', 85), a('Cosmic Dust', 85), a('Accretion Disk', 85), a('Binary Star', 85),
          a('Magnetar', 100), a('Oort Cloud', 100), a('Event Horizon', 100), a('Rogue Planet', 100), a('Dark Matter', 100), a('Dark Energy', 100), a('Singularity', 100), a('Gamma Ray Burst', 100), a('Lagrange Point', 100), a('Heliopause', 100), a('Gravitational Wave', 100), a('Blazar', 100),
        ],
      },
      {
        id: 'cl-school-subjects',
        prompt: 'Name a school subject or academic field',
        answers: [
          a('Math', 10, ['mathematics', 'algebra', 'geometry']), a('Science', 10), a('English', 10, ['reading', 'writing', 'literature']), a('History', 10, ['social studies']),
          a('Art', 15), a('Music', 15, ['band', 'choir']), a('PE', 15, ['physical education', 'gym']), a('Biology', 15),
          a('Chemistry', 30), a('Physics', 30), a('Geography', 30), a('Computer Science', 30, ['coding', 'programming']), a('Spanish', 30), a('French', 30), a('Health', 30),
          a('Economics', 60), a('Psychology', 60), a('Philosophy', 60), a('Sociology', 60), a('Calculus', 60), a('Statistics', 60), a('Trigonometry', 60), a('Theater', 60, ['drama']),
          a('Astronomy', 85), a('Anthropology', 85), a('Linguistics', 85), a('Archaeology', 85), a('Geology', 85), a('Law', 85), a('Engineering', 85), a('Accounting', 85),
          a('Astrophysics', 100), a('Botany', 100), a('Entomology', 100), a('Cartography', 100), a('Epistemology', 100), a('Paleontology', 100), a('Cryptography', 100), a('Neuroscience', 100),
        ],
      },
      {
        id: 'cl-spices',
        prompt: 'Name a cooking spice or culinary herb',
        answers: [
          a('Salt', 10, ['sea salt', 'kosher salt']), a('Pepper', 10, ['black pepper', 'white pepper']), a('Garlic', 10, ['garlic powder']), a('Cinnamon', 10),
          a('Oregano', 15), a('Basil', 15), a('Paprika', 15, ['smoked paprika']), a('Cumin', 15), a('Onion Powder', 15),
          a('Chili Powder', 30), a('Thyme', 30), a('Rosemary', 30), a('Ginger', 30), a('Nutmeg', 30), a('Mint', 30, ['peppermint']), a('Red Pepper Flakes', 30),
          a('Turmeric', 60), a('Cilantro', 60, ['coriander']), a('Parsley', 60), a('Cayenne', 60), a('Clove', 60, ['cloves']), a('Chives', 60), a('Bay Leaf', 60), a('Curry Powder', 60),
          a('Cardamom', 85), a('Saffron', 85), a('Sage', 85), a('Dill', 85), a('Tarragon', 85), a('Allspice', 85), a('Mustard Seed', 85), a('Fennel', 85),
          a('Fenugreek', 100), a('Sumac', 100), a('Star Anise', 100), a('Asafoetida', 100), a('Marjoram', 100), a('Caraway', 100), a('Lemongrass', 100), a('Juniper Berry', 100),
        ],
      },
      {
        id: 'cl-countries-africa',
        prompt: 'Name a country in Africa',
        answers: [
          a('Egypt', 10), a('South Africa', 10), a('Nigeria', 10), a('Kenya', 10), a('Morocco', 10),
          a('Ghana', 15), a('Ethiopia', 15), a('Algeria', 15), a('Tanzania', 15), a('Madagascar', 15),
          a('Cameroon', 30), a('Senegal', 30), a('Tunisia', 30), a('Libya', 30), a('Uganda', 30), a('Sudan', 30), a('Zimbabwe', 30), a('Angola', 30), a('Somalia', 30), a('Ivory Coast', 30, ["cote d'ivoire", 'cote divoire']),
          a('Democratic Republic of the Congo', 60, ['dr congo', 'drc', 'congo']), a('Republic of the Congo', 60), a('Mali', 60), a('Niger', 60), a('Chad', 60), a('Rwanda', 60), a('Zambia', 60), a('Mozambique', 60), a('Namibia', 60), a('Botswana', 60), a('Liberia', 60), a('Sierra Leone', 60), a('Guinea', 60),
          a('Benin', 85), a('Togo', 85), a('Burkina Faso', 85), a('Malawi', 85), a('Gabon', 85), a('Mauritania', 85), a('Eritrea', 85), a('Djibouti', 85), a('South Sudan', 85), a('Central African Republic', 85, ['car']), a('Equatorial Guinea', 85), a('The Gambia', 85, ['gambia']),
          a('Burundi', 100), a('Eswatini', 100, ['swaziland']), a('Lesotho', 100), a('Mauritius', 100), a('Seychelles', 100), a('Cabo Verde', 100, ['cape verde']), a('Comoros', 100), a('Guinea-Bissau', 100), a('Sao Tome and Principe', 100),
        ],
      },
      {
        id: 'cl-breakfast-foods',
        prompt: 'Name a breakfast food or drink',
        answers: [
          a('Eggs', 10, ['scrambled eggs', 'fried egg', 'poached eggs', 'hard boiled egg']), a('Bacon', 10), a('Pancakes', 10), a('Waffles', 10), a('Cereal', 10),
          a('Toast', 15), a('Sausage', 15, ['breakfast sausage']), a('Oatmeal', 15, ['porridge']), a('Bagel', 15), a('Coffee', 15), a('Orange Juice', 15), a('Hash Browns', 15),
          a('Muffin', 30), a('Croissant', 30), a('French Toast', 30), a('Omelette', 30, ['omelet']), a('Yogurt', 30, ['greek yogurt', 'parfait']), a('Donut', 30, ['doughnut']), a('Milk', 30), a('Tea', 30), a('Smoothie', 30), a('Breakfast Burrito', 30), a('Egg Sandwich', 30, ['bacon egg and cheese']),
          a('Cinnamon Roll', 60), a('Biscuits and Gravy', 60), a('Grits', 60), a('Avocado Toast', 60), a('Crepes', 60), a('English Muffin', 60), a('Granola', 60), a('Pop-Tarts', 60, ['pop tart']), a('Fruit Salad', 60), a('Ham', 60), a('Home Fries', 60), a('Apple Juice', 60),
          a('Eggs Benedict', 85), a('Quiche', 85), a('Frittata', 85), a('Corned Beef Hash', 85), a('Scone', 85), a('Lox', 85, ['smoked salmon']), a('Muesli', 85), a('Steak and Eggs', 85), a('Hot Chocolate', 85),
          a('Shakshuka', 100), a('Huevos Rancheros', 100), a('Chilaquiles', 100), a('Congee', 100), a('Kolache', 100), a('Kippers', 100), a('Kedgeree', 100), a('Tamagoyaki', 100), a('Arepas', 100),
        ],
      },
      {
        id: 'cl-vegetables',
        prompt: 'Name a vegetable',
        answers: [
          a('Carrot', 10, ['carrots']), a('Broccoli', 10), a('Potato', 10, ['potatoes', 'sweet potato']), a('Corn', 10), a('Tomato', 10, ['tomatoes']),
          a('Lettuce', 15, ['romaine', 'iceberg lettuce']), a('Onion', 15, ['red onion', 'green onion', 'scallion']), a('Spinach', 15), a('Cucumber', 15), a('Peas', 15, ['green peas', 'snap peas']), a('Green Beans', 15),
          a('Bell Pepper', 30, ['pepper', 'red pepper', 'jalapeno']), a('Garlic', 30), a('Celery', 30), a('Cauliflower', 30), a('Cabbage', 30), a('Mushroom', 30, ['mushrooms']), a('Zucchini', 30), a('Asparagus', 30), a('Brussels Sprouts', 30), a('Pumpkin', 30),
          a('Eggplant', 60, ['aubergine']), a('Kale', 60), a('Radish', 60), a('Beet', 60, ['beetroot']), a('Squash', 60, ['butternut squash', 'acorn squash']), a('Artichoke', 60), a('Sweet Potato', 60, ['yam']), a('Turnip', 60), a('Okra', 60), a('Leek', 60), a('Arugula', 60),
          a('Bok Choy', 85), a('Parsnip', 85), a('Fennel', 85), a('Shallot', 85), a('Watercress', 85), a('Rhubarb', 85), a('Chard', 85, ['swiss chard']), a('Endive', 85), a('Collard Greens', 85), a('Edamame', 85),
          a('Kohlrabi', 100), a('Celeriac', 100), a('Romanesco', 100), a('Jicama', 100), a('Rutabaga', 100), a('Salsify', 100), a('Daikon', 100), a('Bitter Melon', 100), a('Chayote', 100), a('Nopal', 100),
        ],
      },
      {
        id: 'cl-us-presidents',
        prompt: 'Name a U.S. President',
        answers: [
          a('George Washington', 10, ['washington']), a('Abraham Lincoln', 10, ['lincoln']), a('Barack Obama', 10, ['obama']), a('Donald Trump', 10, ['trump']), a('Joe Biden', 10, ['biden']),
          a('Thomas Jefferson', 15, ['jefferson']), a('John F. Kennedy', 15, ['jfk', 'kennedy']), a('George W. Bush', 15, ['george bush', 'bush']), a('Bill Clinton', 15, ['clinton']), a('Ronald Reagan', 15, ['reagan']),
          a('Theodore Roosevelt', 30, ['teddy roosevelt']), a('Franklin D. Roosevelt', 30, ['fdr']), a('Richard Nixon', 30, ['nixon']), a('Jimmy Carter', 30, ['carter']), a('John Adams', 30, ['adams']), a('Andrew Jackson', 30, ['jackson']), a('Ulysses S. Grant', 30, ['grant']),
          a('Dwight D. Eisenhower', 60, ['eisenhower']), a('Harry S. Truman', 60, ['truman']), a('George H. W. Bush', 60), a('James Madison', 60, ['madison']), a('James Monroe', 60, ['monroe']), a('Woodrow Wilson', 60, ['wilson']), a('Lyndon B. Johnson', 60, ['lbj']), a('Gerald Ford', 60, ['ford']), a('Herbert Hoover', 60, ['hoover']),
          a('John Quincy Adams', 85), a('William Howard Taft', 85, ['taft']), a('Calvin Coolidge', 85, ['coolidge']), a('William McKinley', 85, ['mckinley']), a('Grover Cleveland', 85, ['cleveland']), a('Andrew Johnson', 85), a('Martin Van Buren', 85, ['van buren']), a('James K. Polk', 85, ['polk']), a('William Henry Harrison', 85),
          a('Warren G. Harding', 100, ['harding']), a('Rutherford B. Hayes', 100, ['hayes']), a('James A. Garfield', 100, ['garfield']), a('Chester A. Arthur', 100, ['arthur']), a('Benjamin Harrison', 100), a('John Tyler', 100, ['tyler']), a('Zachary Taylor', 100, ['taylor']), a('Millard Fillmore', 100, ['fillmore']), a('Franklin Pierce', 100, ['pierce']), a('James Buchanan', 100, ['buchanan']),
        ],
      },
      {
        id: 'cl-human-body',
        prompt: 'Name an internal organ or bone in the human body',
        answers: [
          a('Heart', 10), a('Brain', 10), a('Lungs', 10, ['lung']), a('Stomach', 10), a('Skull', 10, ['cranium']),
          a('Liver', 15), a('Kidney', 15, ['kidneys']), a('Spine', 15, ['backbone', 'vertebrae']), a('Ribs', 15, ['rib', 'ribcage']), a('Femur', 15),
          a('Intestine', 30, ['small intestine', 'large intestine', 'intestines']), a('Bladder', 30), a('Pancreas', 30), a('Esophagus', 30), a('Pelvis', 30, ['hip bone']), a('Tibia', 30), a('Humerus', 30), a('Collarbone', 30, ['clavicle']), a('Kneecap', 30, ['patella']), a('Jawbone', 30, ['mandible']),
          a('Spleen', 60), a('Appendix', 60), a('Gallbladder', 60), a('Trachea', 60, ['windpipe']), a('Diaphragm', 60), a('Fibula', 60), a('Radius', 60), a('Ulna', 60), a('Sternum', 60, ['breastbone']), a('Scapula', 60, ['shoulder blade']), a('Thyroid', 60), a('Tonsils', 60),
          a('Larynx', 85, ['voice box']), a('Pharynx', 85), a('Aorta', 85), a('Coccyx', 85, ['tailbone']), a('Sacrum', 85), a('Adrenal Gland', 85), a('Pituitary Gland', 85), a('Carpals', 85), a('Metacarpals', 85), a('Tarsals', 85), a('Phalanges', 85),
          a('Hyoid', 100), a('Stapes', 100), a('Incus', 100), a('Malleus', 100), a('Pineal Gland', 100), a('Thymus', 100), a('Duodenum', 100), a('Ileum', 100), a('Jejunum', 100), a('Vomer', 100), a('Ethmoid', 100),
        ],
      },
      {
        id: 'cl-mlb-nhl-teams',
        prompt: 'Name an MLB baseball or NHL hockey team',
        answers: [
          a('New York Yankees', 10, ['yankees']), a('Los Angeles Dodgers', 10, ['dodgers']), a('Boston Red Sox', 10, ['red sox']), a('Chicago Cubs', 10, ['cubs']),
          a('New York Mets', 15, ['mets']), a('Boston Bruins', 15, ['bruins']), a('Toronto Maple Leafs', 15, ['maple leafs']), a('New York Rangers', 15, ['rangers']), a('Houston Astros', 15, ['astros']), a('Atlanta Braves', 15, ['braves']),
          a('Philadelphia Phillies', 30, ['phillies']), a('Chicago Blackhawks', 30, ['blackhawks']), a('Pittsburgh Penguins', 30, ['penguins']), a('Edmonton Oilers', 30, ['oilers']), a('San Francisco Giants', 30, ['giants']), a('St. Louis Cardinals', 30, ['cardinals']), a('Detroit Red Wings', 30, ['red wings']), a('Florida Panthers', 30, ['panthers']), a('Texas Rangers', 30),
          a('San Diego Padres', 60, ['padres']), a('Toronto Blue Jays', 60, ['blue jays']), a('Seattle Mariners', 60, ['mariners']), a('Baltimore Orioles', 60, ['orioles']), a('Chicago White Sox', 60, ['white sox']), a('Vegas Golden Knights', 60, ['golden knights']), a('Colorado Avalanche', 60, ['avalanche']), a('Tampa Bay Lightning', 60, ['lightning']), a('Montreal Canadiens', 60, ['canadiens']), a('Los Angeles Kings', 60, ['kings']),
          a('Milwaukee Brewers', 85, ['brewers']), a('Minnesota Twins', 85, ['twins']), a('Cleveland Guardians', 85, ['guardians']), a('Detroit Tigers', 85, ['tigers']), a('Cincinnati Reds', 85, ['reds']), a('Vancouver Canucks', 85, ['canucks']), a('Dallas Stars', 85, ['stars']), a('Carolina Hurricanes', 85, ['hurricanes']), a('New Jersey Devils', 85, ['devils']), a('Washington Capitals', 85, ['capitals']),
          a('Oakland Athletics', 100, ['athletics', 'as']), a('Miami Marlins', 100, ['marlins']), a('Colorado Rockies', 100, ['rockies']), a('Kansas City Royals', 100, ['royals']), a('Arizona Diamondbacks', 100, ['diamondbacks']), a('Buffalo Sabres', 100, ['sabres']), a('Winnipeg Jets', 100, ['jets']), a('Ottawa Senators', 100, ['senators']), a('Columbus Blue Jackets', 100, ['blue jackets']), a('San Jose Sharks', 100, ['sharks']), a('Utah Hockey Club', 100), a('Seattle Kraken', 100, ['kraken']),
        ],
      },
      {
        id: 'cl-disney-characters',
        prompt: 'Name a classic Disney or Pixar character',
        answers: [
          a('Mickey Mouse', 10, ['mickey']), a('Donald Duck', 10), a('Elsa', 10), a('Simba', 10), a('Woody', 10),
          a('Buzz Lightyear', 15, ['buzz']), a('Goofy', 15), a('Minnie Mouse', 15, ['minnie']), a('Stitch', 15), a('Lightning McQueen', 15, ['mcqueen']), a('Nemo', 15),
          a('Ariel', 30), a('Cinderella', 30), a('Moana', 30), a('Olaf', 30), a('Anna', 30), a('Mulan', 30), a('Aladdin', 30), a('Genie', 30), a('Rapunzel', 30), a('Mike Wazowski', 30), a('Sulley', 30), a('Dory', 30), a('Mr. Incredible', 30),
          a('Belle', 60), a('Snow White', 60), a('Pluto', 60), a('Daisy Duck', 60), a('Tiana', 60), a('Mirabel', 60), a('WALL-E', 60, ['wall e']), a('Remy', 60), a('Baymax', 60), a('Mater', 60), a('Joy', 60), a('Jack Sparrow', 60), a('Mufasa', 60), a('Scar', 60), a('Maleficent', 60),
          a('Hercules', 85), a('Hades', 85), a('Tarzan', 85), a('Pinocchio', 85), a('Dumbo', 85), a('Bambi', 85), a('Peter Pan', 85), a('Tinker Bell', 85), a('Winnie the Pooh', 85, ['pooh']), a('Tigger', 85), a('Cruella de Vil', 85), a('Ursula', 85), a('Gaston', 85), a('Kronk', 85), a('Kuzco', 85),
          a('Oswald the Lucky Rabbit', 100, ['oswald']), a('Scrooge McDuck', 100), a('Darkwing Duck', 100), a('Figment', 100), a('Goliath', 100), a('Quasimodo', 100), a('Esmeralda', 100), a('Jim Hawkins', 100), a('Milo Thatch', 100), a('Dug', 100), a('Carl Fredricksen', 100), a('Bing Bong', 100),
        ],
      },
      {
        id: 'cl-shoe-brands',
        prompt: 'Name a sneaker, shoe, or sportswear brand',
        answers: [
          a('Nike', 10), a('Adidas', 10), a('Jordan', 10, ['air jordan']), a('Converse', 10),
          a('Vans', 15), a('Puma', 15), a('New Balance', 15), a('Crocs', 15), a('Under Armour', 15),
          a('Reebok', 30), a('Skechers', 30), a('Asics', 30), a('Timberland', 30), a('UGG', 30), a('Yeezy', 30), a('Dr. Martens', 30, ['doc martens']),
          a('Hoka', 60), a('On Running', 60, ['on', 'on cloud']), a('Salomon', 60), a('Brooks', 60), a('Saucony', 60), a('Fila', 60), a('Birkenstock', 60), a('Steve Madden', 60), a('Clarks', 60), a('Balenciaga', 60),
          a('Merrell', 85), a('Mizuno', 85), a('K-Swiss', 85, ['k swiss']), a('Kappa', 85), a('Umbro', 85), a('Lululemon', 85), a('Gymshark', 85), a('Sperry', 85), a('Toms', 85), a('Teva', 85),
          a('Veja', 100), a('Allbirds', 100), a('Diadora', 100), a('Karhu', 100), a('Altra', 100), a('La Sportiva', 100), a('Red Wing', 100), a('Common Projects', 100), a('Golden Goose', 100),
        ],
      },
      {
        id: 'cl-harry-potter',
        prompt: 'Name a Harry Potter character, spell, house, or creature',
        answers: [
          a('Harry Potter', 10, ['harry']), a('Hermione Granger', 10, ['hermione']), a('Ron Weasley', 10, ['ron']), a('Voldemort', 10, ['tom riddle']), a('Gryffindor', 10),
          a('Dumbledore', 15, ['albus dumbledore']), a('Snape', 15, ['severus snape']), a('Hagrid', 15), a('Draco Malfoy', 15, ['malfoy']), a('Slytherin', 15), a('Hufflepuff', 15), a('Ravenclaw', 15), a('Dobby', 15),
          a('Expecto Patronum', 30), a('Expelliarmus', 30), a('Avada Kedavra', 30), a('Wingardium Leviosa', 30), a('Sirius Black', 30), a('Luna Lovegood', 30), a('Neville Longbottom', 30), a('Hedwig', 30), a('Hogwarts', 30), a('Dementor', 30),
          a('Lumos', 60), a('Alohomora', 60), a('Stupefy', 60), a('Crucio', 60), a('McGonagall', 60), a('Ginny Weasley', 60), a('Fred Weasley', 60), a('George Weasley', 60), a('Bellatrix Lestrange', 60), a('Remus Lupin', 60), a('Hippogriff', 60, ['buckbeak']), a('Basilisk', 60), a('Phoenix', 60, ['fawkes']),
          a('Sectumsempra', 85), a('Riddikulus', 85), a('Accio', 85), a('Obliviate', 85), a('Cedric Diggory', 85), a('Newt Scamander', 85), a('Mad-Eye Moody', 85), a('Thestral', 85), a('Niffler', 85), a('Boggart', 85), a('Centaur', 85),
          a('Imperio', 100), a('Felix Felicis', 100), a('Horcrux', 100), a('Bowtruckle', 100), a('Acromantula', 100, ['aragog']), a('Mandrake', 100), a('Peeves', 100), a('Regulus Black', 100), a('Horace Slughorn', 100), a('Gellert Grindelwald', 100),
        ],
      },
      {
        id: 'cl-star-wars',
        prompt: 'Name a Star Wars character, planet, or starship',
        answers: [
          a('Darth Vader', 10, ['vader', 'anakin skywalker']), a('Luke Skywalker', 10, ['luke']), a('Yoda', 10), a('Death Star', 10),
          a('Obi-Wan Kenobi', 15, ['obi wan']), a('Han Solo', 15), a('Princess Leia', 15, ['leia']), a('Chewbacca', 15, ['chewie']), a('R2-D2', 15, ['r2d2']), a('C-3PO', 15, ['c3po']), a('Millennium Falcon', 15), a('Grogu', 15, ['baby yoda']),
          a('Mandalorian', 30, ['din djarin', 'mando']), a('Darth Maul', 30, ['maul']), a('Emperor Palpatine', 30, ['palpatine', 'darth sidious']), a('Kylo Ren', 30), a('Rey', 30), a('Boba Fett', 30), a('Ahsoka Tano', 30, ['ahsoka']), a('Tatooine', 30), a('X-Wing', 30, ['x wing']), a('TIE Fighter', 30), a('Stormtrooper', 30),
          a('Lando Calrissian', 60), a('Mace Windu', 60), a('Qui-Gon Jinn', 60), a('Padme Amidala', 60, ['padme']), a('Count Dooku', 60), a('General Grievous', 60), a('Captain Rex', 60), a('Star Destroyer', 60), a('Coruscant', 60), a('Hoth', 60), a('Naboo', 60), a('Endor', 60), a('Mustafar', 60), a('Kamino', 60),
          a('Grand Admiral Thrawn', 85, ['thrawn']), a('Cad Bane', 85), a('Bo-Katan', 85), a('Jango Fett', 85), a('BB-8', 85, ['bb8']), a('Cassian Andor', 85, ['andor']), a('Cal Kestis', 85), a('Dagobah', 85), a('Kashyyyk', 85), a('Geonosis', 85), a('Bespin', 85), a('Slave I', 85),
          a('Darth Revan', 100, ['revan']), a('Darth Bane', 100), a('Plo Koon', 100), a('Kit Fisto', 100), a('Hondo Ohnaka', 100), a('Sabine Wren', 100), a('Ezra Bridger', 100), a('Exegol', 100), a('Lothal', 100), a('Dathomir', 100), a('Ebon Hawk', 100), a('Venator', 100),
        ],
      },
    ],
  },
  {
    id: 'minecraft',
    title: 'Minecraft Mode',
    subtitle: 'Mobs, Biomes, Redstone, Lore & Items',
    description: 'Dive deep through the Overworld, Nether, and End across mobs, enchantments, biomes, discs, and obscure mechanics.',
    accent: '#22c55e',
    badgeText: 'Minecraft',
    prompts: [
      {
        id: 'mc-hostile-mobs',
        prompt: 'Name a hostile mob in Minecraft',
        answers: [
          a('Creeper', 10, ['charged creeper']), a('Zombie', 10, ['baby zombie']), a('Skeleton', 10),
          a('Spider', 15), a('Enderman', 15), a('Witch', 15), a('Ghast', 15),
          a('Slime', 30), a('Blaze', 30), a('Wither Skeleton', 30), a('Drowned', 30), a('Pillager', 30), a('Phantom', 30), a('Cave Spider', 30), a('Zombie Villager', 30), a('Piglin', 30), a('Zombified Piglin', 30, ['zombie pigman', 'pigman']),
          a('Magma Cube', 60), a('Guardian', 60), a('Elder Guardian', 60), a('Evoker', 60), a('Vindicator', 60), a('Piglin Brute', 60), a('Hoglin', 60), a('Warden', 60), a('Wither', 60), a('Ender Dragon', 60),
          a('Shulker', 85), a('Silverfish', 85), a('Ravager', 85), a('Husk', 85), a('Stray', 85), a('Zoglin', 85), a('Skeleton Horseman', 85), a('Johnny', 85),
          a('Breeze', 100), a('Bogged', 100), a('Vex', 100), a('Endermite', 100), a('Creaking', 100), a('Illusioner', 100), a('Killer Bunny', 100, ['killer rabbit']), a('Giant', 100),
        ],
      },
      {
        id: 'mc-biomes',
        prompt: 'Name a Minecraft biome',
        answers: [
          a('Plains', 10), a('Forest', 10, ['oak forest']), a('Desert', 10), a('Ocean', 10),
          a('Jungle', 15), a('Taiga', 15), a('Swamp', 15), a('Savanna', 15), a('River', 15), a('Beach', 15),
          a('Dark Forest', 30, ['roofed forest']), a('Birch Forest', 30), a('Snowy Plains', 30, ['tundra', 'snowy tundra', 'snow plains']), a('Badlands', 30, ['mesa']), a('Cherry Grove', 30, ['cherry blossom']), a('Nether Wastes', 30), a('End', 30, ['the end']), a('Meadow', 30), a('Flower Forest', 30),
          a('Mushroom Fields', 60, ['mushroom island']), a('Mangrove Swamp', 60), a('Deep Dark', 60), a('Lush Caves', 60), a('Dripstone Caves', 60), a('Crimson Forest', 60), a('Warped Forest', 60), a('Snowy Taiga', 60), a('Deep Ocean', 60), a('Frozen Ocean', 60), a('Sparse Jungle', 60),
          a('Ice Spikes', 85), a('Bamboo Jungle', 85), a('Stony Peaks', 85), a('Jagged Peaks', 85), a('Basalt Deltas', 85), a('Soul Sand Valley', 85), a('Old Growth Pine Taiga', 85), a('Old Growth Spruce Taiga', 85), a('Frozen Peaks', 85), a('Windswept Forest', 85), a('Stony Shore', 85), a('Cold Ocean', 85), a('Lukewarm Ocean', 85),
          a('Pale Garden', 100), a('Sunflower Plains', 100), a('Eroded Badlands', 100), a('Windswept Hills', 100, ['extreme hills']), a('Grove', 100), a('Warm Ocean', 100), a('End Highlands', 100), a('End Midlands', 100), a('End Barrens', 100), a('Wooded Badlands', 100), a('Windswept Savanna', 100), a('Savanna Plateau', 100), a('Snowy Slopes', 100), a('Snowy Beach', 100), a('The Void', 100),
        ],
      },
      {
        id: 'mc-enchantments',
        prompt: 'Name a Minecraft enchantment',
        answers: [
          a('Sharpness', 10), a('Protection', 10), a('Mending', 10), a('Unbreaking', 10),
          a('Efficiency', 15), a('Fortune', 15), a('Silk Touch', 15), a('Fire Aspect', 15), a('Knockback', 15),
          a('Power', 30), a('Infinity', 30), a('Looting', 30), a('Feather Falling', 30), a('Thorns', 30), a('Flame', 30), a('Fire Protection', 30), a('Blast Protection', 30), a('Projectile Protection', 30),
          a('Smite', 60), a('Bane of Arthropods', 60), a('Frost Walker', 60), a('Depth Strider', 60), a('Respiration', 60), a('Aqua Affinity', 60), a('Punch', 60), a('Lure', 60), a('Luck of the Sea', 60), a('Quick Charge', 60),
          a('Riptide', 85), a('Channeling', 85), a('Loyalty', 85), a('Multishot', 85), a('Piercing', 85), a('Sweeping Edge', 85), a('Soul Speed', 85),
          a('Swift Sneak', 100), a('Wind Burst', 100), a('Breach', 100), a('Density', 100), a('Impaling', 100), a('Curse of Vanishing', 100), a('Curse of Binding', 100),
        ],
      },
      {
        id: 'mc-ores',
        prompt: 'Name an ore or mineral in Minecraft',
        answers: [
          a('Diamond', 10, ['diamond ore', 'diamond ingot']), a('Iron', 10, ['iron ore', 'iron ingot']), a('Gold', 10, ['gold ore', 'gold ingot']),
          a('Coal', 15, ['coal ore']), a('Emerald', 15, ['emerald ore']), a('Redstone', 15, ['redstone ore', 'redstone dust']),
          a('Lapis Lazuli', 30, ['lapis', 'lapis ore']), a('Copper', 30, ['copper ore', 'copper ingot']), a('Ancient Debris', 30, ['netherite', 'netherite scrap', 'netherite ingot']),
          a('Nether Quartz', 60, ['quartz', 'quartz ore', 'nether quartz ore']), a('Nether Gold Ore', 60, ['nether gold']), a('Amethyst', 60, ['amethyst shard', 'amethyst cluster']), a('Charcoal', 60), a('Flint', 60),
          a('Deepslate Emerald Ore', 85), a('Deepslate Diamond Ore', 85), a('Deepslate Iron Ore', 85), a('Deepslate Gold Ore', 85), a('Deepslate Redstone Ore', 85), a('Deepslate Lapis Ore', 85), a('Deepslate Coal Ore', 85), a('Deepslate Copper Ore', 85), a('Raw Iron', 85), a('Raw Gold', 85), a('Raw Copper', 85),
          a('Gilded Blackstone', 100), a('Glowstone Dust', 100, ['glowstone']), a('Prismarine Shard', 100), a('Resin', 100, ['resin clump']), a('Echo Shard', 100), a('Clay', 100),
        ],
      },
      {
        id: 'mc-structures',
        prompt: 'Name a generated structure in Minecraft',
        answers: [
          a('Village', 10), a('Stronghold', 10), a('Nether Fortress', 10, ['fortress']),
          a('End City', 15, ['end ship']), a('Desert Temple', 15, ['desert pyramid', 'pyramid']), a('Dungeon', 15, ['monster room', 'spawner room']), a('Mineshaft', 15, ['abandoned mineshaft']),
          a('Bastion Remnant', 30, ['bastion']), a('Woodland Mansion', 30, ['mansion']), a('Ocean Monument', 30, ['monument']), a('Pillager Outpost', 30, ['outpost']), a('Shipwreck', 30),
          a('Ancient City', 60), a('Jungle Temple', 60, ['jungle pyramid']), a('Ruined Portal', 60), a('Witch Hut', 60, ['swamp hut']), a('Obsidian Pillar', 60, ['end pillar', 'exit portal']),
          a('Igloo', 85), a('Trial Chambers', 85, ['trial chamber']), a('Ocean Ruins', 85, ['underwater ruins']), a('Buried Treasure', 85), a('Desert Well', 85),
          a('Trail Ruins', 100), a('Amethyst Geode', 100, ['geode']), a('Fossil', 100, ['nether fossil']), a('End Gateway', 100), a('Bonus Chest', 100), a('Chorus Tree', 100),
        ],
      },
      {
        id: 'mc-redstone',
        prompt: 'Name a redstone component or mechanism',
        answers: [
          a('Redstone Dust', 10, ['redstone', 'redstone wire']), a('Piston', 10), a('Sticky Piston', 10), a('Lever', 10),
          a('Button', 15, ['stone button', 'oak button', 'wooden button']), a('Pressure Plate', 15, ['stone pressure plate', 'oak pressure plate', 'weighted pressure plate']), a('Redstone Torch', 15), a('TNT', 15),
          a('Repeater', 30, ['redstone repeater']), a('Observer', 30), a('Hopper', 30), a('Dispenser', 30), a('Dropper', 30), a('Door', 30, ['iron door']), a('Trapdoor', 30, ['iron trapdoor']),
          a('Comparator', 60, ['redstone comparator']), a('Redstone Lamp', 60), a('Redstone Block', 60, ['block of redstone']), a('Note Block', 60), a('Tripwire Hook', 60, ['tripwire']), a('Powered Rail', 60), a('Detector Rail', 60), a('Activator Rail', 60),
          a('Daylight Detector', 85, ['daylight sensor']), a('Target Block', 85, ['target']), a('Lectern', 85), a('Trapped Chest', 85), a('Slime Block', 85), a('Honey Block', 85), a('TNT Minecart', 85, ['minecart with tnt']), a('Bell', 85),
          a('Crafter', 100), a('Sculk Sensor', 100, ['calibrated sculk sensor']), a('Copper Bulb', 100), a('Lightning Rod', 100), a('Jukebox', 100), a('Chiseled Bookshelf', 100),
        ],
      },
      {
        id: 'mc-music-discs',
        prompt: 'Name a Minecraft Music Disc',
        answers: [
          a('Pigstep', 10), a('Cat', 10),
          a('13', 15, ['c418 13', 'disc 13']), a('Otherside', 15), a('Stal', 15),
          a('Chirp', 30), a('Blocks', 30), a('Mellohi', 30), a('Wait', 30, ['where are we now']), a('Far', 30),
          a('Mall', 60), a('Ward', 60), a('Strad', 60),
          a('11', 85, ['disc 11']), a('5', 85, ['disc 5']), a('Relic', 85),
          a('Creator', 100), a('Precipice', 100), a('Creator (Music Box)', 100, ['creator music box']), a('Lava Chicken', 100), a('Tears', 100),
        ],
      },
      {
        id: 'mc-food',
        prompt: 'Name a food item in Minecraft',
        answers: [
          a('Steak', 10, ['cooked beef', 'raw beef', 'beef']), a('Golden Apple', 10, ['gapple']), a('Bread', 10), a('Apple', 10),
          a('Porkchop', 15, ['cooked porkchop', 'raw porkchop']), a('Golden Carrot', 15), a('Cake', 15), a('Cookie', 15), a('Baked Potato', 15, ['potato']), a('Carrot', 15),
          a('Cooked Chicken', 30, ['chicken', 'raw chicken']), a('Melon Slice', 30, ['watermelon', 'melon']), a('Enchanted Golden Apple', 30, ['notch apple', 'god apple']), a('Pumpkin Pie', 30), a('Cooked Mutton', 30, ['mutton']), a('Cooked Rabbit', 30, ['rabbit']),
          a('Sweet Berries', 60, ['berries']), a('Cooked Salmon', 60, ['salmon', 'raw salmon']), a('Cooked Cod', 60, ['cod', 'raw cod', 'fish']), a('Mushroom Stew', 60), a('Honey Bottle', 60, ['honey']), a('Beetroot', 60), a('Milk Bucket', 60, ['milk']),
          a('Rabbit Stew', 85), a('Chorus Fruit', 85), a('Glow Berries', 85), a('Dried Kelp', 85), a('Beetroot Soup', 85),
          a('Suspicious Stew', 100), a('Rotten Flesh', 100), a('Spider Eye', 100), a('Pufferfish', 100), a('Poisonous Potato', 100), a('Tropical Fish', 100),
        ],
      },
      {
        id: 'mc-wood',
        prompt: 'Name a Minecraft wood or tree type',
        answers: [
          a('Oak', 10, ['oak wood', 'oak planks', 'oak log', 'oak tree']), a('Spruce', 10, ['spruce wood', 'spruce planks', 'spruce log']), a('Birch', 10, ['birch wood', 'birch planks', 'birch log']),
          a('Dark Oak', 15, ['dark oak wood', 'dark oak planks', 'dark oak log']), a('Jungle', 15, ['jungle wood', 'jungle planks', 'jungle log']), a('Acacia', 15, ['acacia wood', 'acacia planks', 'acacia log']),
          a('Cherry', 30, ['cherry blossom', 'cherry wood', 'cherry planks', 'cherry log']), a('Crimson', 30, ['crimson stem', 'crimson wood', 'crimson planks', 'crimson hyphae']), a('Warped', 30, ['warped stem', 'warped wood', 'warped planks', 'warped hyphae']),
          a('Mangrove', 60, ['mangrove wood', 'mangrove planks', 'mangrove log']), a('Bamboo', 60, ['bamboo planks', 'bamboo mosaic', 'block of bamboo']),
          a('Azalea', 85, ['azalea tree', 'flowering azalea']), a('Mushroom', 85, ['huge mushroom', 'red mushroom block', 'brown mushroom block']),
          a('Pale Oak', 100, ['pale oak wood', 'pale oak planks', 'pale oak log']), a('Chorus Tree', 100, ['chorus plant']),
        ],
      },
      {
        id: 'mc-potions',
        prompt: 'Name a Minecraft potion or status effect',
        answers: [
          a('Healing', 10, ['instant health', 'potion of healing']), a('Strength', 10, ['potion of strength']), a('Speed', 10, ['swiftness', 'potion of swiftness']), a('Regeneration', 10, ['regen', 'potion of regeneration']),
          a('Fire Resistance', 15, ['potion of fire resistance']), a('Invisibility', 15, ['potion of invisibility']), a('Night Vision', 15, ['potion of night vision']), a('Poison', 15, ['potion of poison']),
          a('Jump Boost', 30, ['leaping', 'potion of leaping']), a('Water Breathing', 30, ['potion of water breathing']), a('Weakness', 30, ['potion of weakness']), a('Slowness', 30, ['potion of slowness']), a('Harming', 30, ['instant damage', 'potion of harming']), a('Absorption', 30), a('Hunger', 30),
          a('Slow Falling', 60, ['potion of slow falling']), a('Turtle Master', 60, ['potion of the turtle master']), a('Haste', 60), a('Levitation', 60), a('Wither', 60), a('Glowing', 60), a('Health Boost', 60), a('Luck', 60),
          a('Mining Fatigue', 85), a('Blindness', 85), a('Resistance', 85), a('Saturation', 85), a('Bad Omen', 85), a('Hero of the Village', 85), a('Nausea', 85), a('Bad Luck', 85, ['unluck']),
          a('Darkness', 100), a("Dolphin's Grace", 100, ['dolphins grace']), a('Conduit Power', 100), a('Infested', 100), a('Oozing', 100), a('Weaving', 100), a('Wind Charged', 100), a('Raid Omen', 100), a('Trial Omen', 100),
        ],
      },
      {
        id: 'mc-passive-mobs',
        prompt: 'Name a passive or tameable mob in Minecraft',
        answers: [
          a('Cow', 10), a('Pig', 10), a('Sheep', 10), a('Wolf', 10, ['dog', 'tamed wolf']),
          a('Chicken', 15), a('Horse', 15), a('Cat', 15), a('Villager', 15),
          a('Fox', 30), a('Bee', 30), a('Axolotl', 30), a('Rabbit', 30, ['bunny']), a('Parrot', 30), a('Turtle', 30), a('Iron Golem', 30), a('Panda', 30), a('Dolphin', 30), a('Goat', 30),
          a('Frog', 60), a('Camel', 60), a('Llama', 60), a('Squid', 60), a('Mooshroom', 60, ['mushroom cow']), a('Donkey', 60), a('Polar Bear', 60), a('Salmon', 60), a('Cod', 60),
          a('Strider', 85), a('Allay', 85), a('Armadillo', 85), a('Bat', 85), a('Glow Squid', 85), a('Ocelot', 85), a('Pufferfish', 85), a('Tropical Fish', 85), a('Trader Llama', 85),
          a('Sniffer', 100), a('Tadpole', 100), a('Wandering Trader', 100), a('Mule', 100), a('Skeleton Horse', 100), a('Snow Golem', 100), a('Zombie Horse', 100), a('Happy Ghast', 100),
        ],
      },
      {
        id: 'mc-villagers',
        prompt: 'Name a Villager profession or rank in Minecraft',
        answers: [
          a('Librarian', 10), a('Farmer', 10), a('Armorer', 10),
          a('Weaponsmith', 15, ['weapon smith']), a('Toolsmith', 15, ['tool smith']), a('Cleric', 15),
          a('Butcher', 30), a('Fletcher', 30), a('Cartographer', 30), a('Wandering Trader', 30),
          a('Leatherworker', 60, ['leather worker']), a('Fisherman', 60), a('Shepherd', 60), a('Novice', 60), a('Master', 60),
          a('Mason', 85, ['stone mason', 'stonemason']), a('Apprentice', 85), a('Journeyman', 85), a('Expert', 85),
          a('Nitwit', 100), a('Unemployed', 100), a('Zombie Villager', 100),
        ],
      },
      {
        id: 'mc-nether',
        prompt: 'Name a block, item, or mob found in the Nether',
        answers: [
          a('Netherrack', 10), a('Obsidian', 10), a('Blaze', 10), a('Ghast', 10), a('Lava', 10),
          a('Netherite', 15, ['ancient debris', 'netherite scrap']), a('Glowstone', 15, ['glowstone dust']), a('Magma Block', 15), a('Piglin', 15), a('Soul Sand', 15), a('Zombified Piglin', 15, ['zombie pigman']),
          a('Nether Brick', 30, ['nether bricks']), a('Wither Skeleton', 30), a('Nether Wart', 30, ['nether wart block']), a('Blaze Rod', 30, ['blaze powder']), a('Quartz', 30, ['nether quartz', 'nether quartz ore']), a('Magma Cube', 30), a('Hoglin', 30), a('Piglin Brute', 30),
          a('Crimson Fungus', 60, ['crimson nylium', 'crimson stem']), a('Warped Fungus', 60, ['warped nylium', 'warped stem', 'warped wart block']), a('Basalt', 60, ['polished basalt']), a('Blackstone', 60, ['gilded blackstone']), a('Strider', 60), a('Nether Gold Ore', 60), a('Gold Block', 60), a('Fire', 60, ['soul fire']),
          a('Shroomlight', 85), a('Crying Obsidian', 85), a('Respawn Anchor', 85), a('Soul Soil', 85), a('Ghast Tear', 85), a('Soul Torch', 85), a('Soul Lantern', 85), a('Soul Campfire', 85), a('Zoglin', 85), a('Enderman', 85),
          a('Bone Block', 100), a('Lodestone', 100), a('Pigstep', 100), a('Netherite Upgrade', 100), a('Weeping Vines', 100), a('Twisting Vines', 100), a('Dried Ghast', 100), a('Snout Armor Trim', 100), a('Rib Armor Trim', 100),
        ],
      },
      {
        id: 'mc-lights',
        prompt: 'Name a block that emits light in Minecraft',
        answers: [
          a('Torch', 10), a('Glowstone', 10), a('Lantern', 10),
          a('Lava', 15, ['lava cauldron']), a('Sea Lantern', 15), a('Redstone Lamp', 15), a("Jack o'Lantern", 15, ['jack o lantern']),
          a('Campfire', 30), a('Beacon', 30), a('Shroomlight', 30), a('End Rod', 30), a('Redstone Torch', 30), a('Fire', 30, ['soul fire']), a('Furnace', 30, ['lit furnace']),
          a('Soul Torch', 60), a('Soul Lantern', 60), a('Soul Campfire', 60), a('Magma Block', 60), a('Glow Lichen', 60), a('Froglight', 60, ['ochre froglight', 'verdant froglight', 'pearlescent froglight']), a('Enchanting Table', 60), a('End Portal Frame', 60),
          a('Sea Pickle', 85), a('Candle', 85), a('Crying Obsidian', 85), a('Respawn Anchor', 85), a('Amethyst Cluster', 85), a('Blast Furnace', 85), a('Smoker', 85), a('Redstone Ore', 85),
          a('Conduit', 100), a('Copper Bulb', 100), a('Dragon Egg', 100), a('Sculk Catalyst', 100), a('Brewing Stand', 100), a('Ender Chest', 100), a('Brown Mushroom', 100), a('Glow Item Frame', 100), a('Firefly Bush', 100),
        ],
      },
      {
        id: 'mc-bosses',
        prompt: 'Name a Minecraft boss or mini-boss',
        answers: [
          a('Ender Dragon', 10, ['dragon']), a('Wither', 10, ['the wither']),
          a('Warden', 15), a('Elder Guardian', 15),
          a('Ravager', 30), a('Evoker', 30), a('Trial Spawner', 30),
          a('Piglin Brute', 60), a('Iron Golem', 60), a('Creaking', 60), a('Vindicator', 60),
          a('Breeze', 85), a('Illusioner', 85), a('Giant', 85), a('Killer Bunny', 85),
          a('Arch-Illager', 100, ['arch illager']), a('Heart of Ender', 100), a('Redstone Monstrosity', 100), a('Wither Storm', 100), a('Mooshroom Monstrosity', 100), a('Corrupted Cauldron', 100), a('Tempest Golem', 100),
        ],
      },
      {
        id: 'mc-gravity-blocks',
        prompt: 'Name a Minecraft block affected by gravity',
        answers: [
          a('Sand', 10), a('Gravel', 10),
          a('Anvil', 15, ['chipped anvil', 'damaged anvil']), a('Red Sand', 15),
          a('Concrete Powder', 30, ['white concrete powder', 'black concrete powder', 'red concrete powder', 'blue concrete powder', 'green concrete powder', 'yellow concrete powder', 'pink concrete powder']), a('Dragon Egg', 30),
          a('Scaffolding', 60), a('Pointed Dripstone', 60, ['dripstone']),
          a('Suspicious Sand', 85), a('Suspicious Gravel', 85),
          a('Snow Layer', 100, ['top snow', 'snow']), a('Powder Snow', 100),
        ],
      },
      {
        id: 'mc-end',
        prompt: 'Name a block, item, or mob found in The End',
        answers: [
          a('Enderman', 10), a('Ender Dragon', 10), a('End Stone', 10),
          a('Elytra', 15), a('Shulker', 15), a('End Crystal', 15), a('Obsidian', 15), a('Ender Pearl', 15),
          a('Chorus Fruit', 30, ['chorus plant', 'chorus flower']), a('Purpur Block', 30, ['purpur', 'purpur pillar', 'purpur stairs']), a('Dragon Egg', 30), a('Ender Chest', 30), a('End Portal', 30, ['end portal frame']),
          a('End Rod', 60), a('Shulker Box', 60, ['shulker shell']), a('Dragon Breath', 60, ["dragon's breath"]), a('Diamond Armor', 60, ['diamond sword']), a('Magenta Stained Glass', 60),
          a('Endermite', 85), a('End Gateway', 85), a('Dragon Head', 85), a('Bedrock', 85), a('Potion of Healing', 85, ['brewing stand']),
          a('Spire Armor Trim', 100), a('Eye Armor Trim', 100), a('End Stone Bricks', 100), a('Popped Chorus Fruit', 100), a('Magenta Banner', 100),
        ],
      },
      {
        id: 'mc-weapons',
        prompt: 'Name a weapon or combat tool in Minecraft',
        answers: [
          a('Sword', 10, ['wooden sword', 'stone sword', 'iron sword', 'golden sword', 'diamond sword', 'netherite sword']), a('Bow', 10), a('Axe', 10, ['wooden axe', 'stone axe', 'iron axe', 'golden axe', 'diamond axe', 'netherite axe']),
          a('Crossbow', 15), a('Trident', 15), a('Shield', 15),
          a('Mace', 30), a('TNT', 30), a('Arrows', 30, ['arrow', 'spectral arrow']), a('Lava Bucket', 30),
          a('End Crystal', 60), a('Snowball', 60), a('Egg', 60), a('Fishing Rod', 60), a('Flint and Steel', 60),
          a('Fire Charge', 85), a('Splash Potion', 85, ['splash potion of harming', 'splash potion of poison']), a('Wind Charge', 85), a('Respawn Anchor', 85),
          a('Lingering Potion', 100), a('Tipped Arrow', 100), a('Firework Rocket', 100), a('TNT Minecart', 100), a('Spear', 100),
        ],
      },
      {
        id: 'mc-flowers',
        prompt: 'Name a flower or plant in Minecraft',
        answers: [
          a('Poppy', 10), a('Dandelion', 10), a('Rose Bush', 10, ['rose']),
          a('Sunflower', 15), a('Tulip', 15, ['red tulip', 'pink tulip', 'white tulip', 'orange tulip']), a('Oxeye Daisy', 15, ['daisy']), a('Lily Pad', 15),
          a('Blue Orchid', 30), a('Allium', 30), a('Cornflower', 30), a('Lily of the Valley', 30), a('Vine', 30, ['vines']), a('Tall Grass', 30, ['grass', 'short grass']),
          a('Wither Rose', 60), a('Peony', 60), a('Lilac', 60), a('Azure Bluet', 60), a('Moss', 60, ['moss block', 'moss carpet']), a('Dead Bush', 60), a('Dripleaf', 60, ['big dripleaf', 'small dripleaf']),
          a('Spore Blossom', 85), a('Torchflower', 85), a('Pitcher Plant', 85), a('Hanging Roots', 85), a('Glow Lichen', 85),
          a('Eyeblossom', 100, ['open eyeblossom', 'closed eyeblossom']), a('Pink Petals', 100), a('Fern', 100, ['large fern']), a('Wildflowers', 100), a('Cactus Flower', 100),
        ],
      },
      {
        id: 'mc-crops',
        prompt: 'Name a farmable crop or plantable seed in Minecraft',
        answers: [
          a('Wheat', 10, ['wheat seeds', 'seeds']), a('Carrot', 10), a('Potato', 10),
          a('Pumpkin', 15, ['pumpkin seeds']), a('Melon', 15, ['melon seeds', 'watermelon']), a('Sugar Cane', 15),
          a('Beetroot', 30, ['beetroot seeds']), a('Cocoa Beans', 30), a('Nether Wart', 30),
          a('Bamboo', 60), a('Sweet Berries', 60), a('Kelp', 60), a('Mushroom', 60, ['red mushroom', 'brown mushroom']), a('Chorus Flower', 60, ['chorus fruit']),
          a('Cactus', 85), a('Glow Berries', 85), a('Tree Sapling', 85, ['sapling', 'oak sapling']),
          a('Torchflower Seeds', 100), a('Pitcher Pod', 100), a('Sea Pickle', 100),
        ],
      },
      {
        id: 'mc-dyes',
        prompt: 'Name a dye color in Minecraft',
        answers: [
          a('Red', 10, ['red dye']), a('Blue', 10, ['blue dye']), a('Green', 10, ['green dye']), a('Yellow', 10, ['yellow dye']),
          a('Black', 15, ['black dye']), a('White', 15, ['white dye']), a('Pink', 15, ['pink dye']), a('Purple', 15, ['purple dye']),
          a('Orange', 30, ['orange dye']), a('Cyan', 30, ['cyan dye']), a('Lime', 30, ['lime dye']),
          a('Light Blue', 60, ['light blue dye']), a('Magenta', 60, ['magenta dye']), a('Brown', 60, ['brown dye']),
          a('Gray', 85, ['grey', 'gray dye', 'grey dye']),
          a('Light Gray', 100, ['light grey', 'light gray dye', 'light grey dye']),
        ],
      },
      {
        id: 'mc-rideable',
        prompt: 'Name something you can ride or fly on in Minecraft',
        answers: [
          a('Horse', 10), a('Pig', 10), a('Boat', 10, ['oak boat', 'bamboo raft', 'raft']),
          a('Minecart', 15), a('Elytra', 15), a('Donkey', 15),
          a('Camel', 30), a('Strider', 30),
          a('Mule', 60), a('Llama', 60),
          a('Skeleton Horse', 85), a('Trader Llama', 85), a('Zombie Horse', 85),
          a('Chest Boat', 100, ['boat with chest']), a('Happy Ghast', 100), a('Nautilus', 100),
        ],
      },
      {
        id: 'mc-tools-armor',
        prompt: 'Name a tool or armor piece in Minecraft (no swords or bows)',
        answers: [
          a('Pickaxe', 10, ['wooden pickaxe', 'stone pickaxe', 'iron pickaxe', 'golden pickaxe', 'diamond pickaxe', 'netherite pickaxe']), a('Axe', 10, ['wooden axe', 'stone axe', 'iron axe', 'golden axe', 'diamond axe', 'netherite axe']), a('Shovel', 10, ['wooden shovel', 'stone shovel', 'iron shovel', 'golden shovel', 'diamond shovel', 'netherite shovel']), a('Helmet', 10, ['leather cap', 'iron helmet', 'golden helmet', 'diamond helmet', 'netherite helmet', 'chainmail helmet']),
          a('Chestplate', 15, ['leather tunic', 'iron chestplate', 'golden chestplate', 'diamond chestplate', 'netherite chestplate', 'chainmail chestplate']), a('Leggings', 15, ['leather pants', 'iron leggings', 'golden leggings', 'diamond leggings', 'netherite leggings', 'chainmail leggings']), a('Boots', 15, ['leather boots', 'iron boots', 'golden boots', 'diamond boots', 'netherite boots', 'chainmail boots']), a('Hoe', 15, ['wooden hoe', 'stone hoe', 'iron hoe', 'golden hoe', 'diamond hoe', 'netherite hoe']), a('Fishing Rod', 15), a('Shield', 15), a('Elytra', 15),
          a('Flint and Steel', 30), a('Shears', 30), a('Bucket', 30, ['water bucket', 'lava bucket', 'milk bucket', 'powder snow bucket']), a('Compass', 30),
          a('Clock', 60), a('Spyglass', 60), a('Turtle Shell', 60, ['turtle helmet']), a('Brush', 60), a('Map', 60, ['empty map']),
          a('Recovery Compass', 85), a('Carrot on a Stick', 85), a('Warped Fungus on a Stick', 85), a('Diamond Horse Armor', 85, ['iron horse armor', 'golden horse armor', 'horse armor']),
          a('Wolf Armor', 100), a('Leather Horse Armor', 100), a('Bundle', 100), a('Lead', 100), a('Saddle', 100),
        ],
      },
      {
        id: 'mc-stones-bricks',
        prompt: 'Name a stone or brick block variant in Minecraft',
        answers: [
          a('Cobblestone', 10, ['mossy cobblestone']), a('Stone', 10, ['smooth stone']), a('Stone Bricks', 10, ['cracked stone bricks', 'mossy stone bricks', 'chiseled stone bricks']),
          a('Obsidian', 15), a('Deepslate', 15, ['deepslate bricks', 'deepslate tiles']), a('Granite', 15, ['polished granite']), a('Diorite', 15, ['polished diorite']), a('Andesite', 15, ['polished andesite']), a('Bricks', 15, ['brick block']),
          a('Nether Bricks', 30, ['red nether bricks', 'chiseled nether bricks']), a('Blackstone', 30, ['polished blackstone', 'polished blackstone bricks']), a('Sandstone', 30, ['red sandstone', 'smooth sandstone', 'chiseled sandstone']), a('Quartz', 30, ['quartz block', 'quartz bricks', 'smooth quartz']), a('Terracotta', 30),
          a('Basalt', 60, ['smooth basalt', 'polished basalt']), a('Prismarine', 60, ['prismarine bricks', 'dark prismarine']), a('Tuff', 60, ['polished tuff', 'tuff bricks']), a('Calcite', 60), a('Mud Bricks', 60, ['packed mud']), a('Dripstone Block', 60),
          a('End Stone Bricks', 85, ['end stone']), a('Cobbled Deepslate', 85), a('Gilded Blackstone', 85), a('Crying Obsidian', 85), a('Purpur Block', 85),
          a('Chiseled Tuff Bricks', 100), a('Cracked Nether Bricks', 100), a('Resin Bricks', 100), a('Lodestone', 100), a('Reinforced Deepslate', 100),
        ],
      },
      {
        id: 'mc-workstations',
        prompt: 'Name a utility or workstation block in Minecraft',
        answers: [
          a('Crafting Table', 10), a('Furnace', 10), a('Enchanting Table', 10),
          a('Anvil', 15), a('Brewing Stand', 15), a('Blast Furnace', 15), a('Smoker', 15), a('Barrel', 15),
          a('Smithing Table', 30), a('Grindstone', 30), a('Stonecutter', 30), a('Composter', 30),
          a('Lectern', 60), a('Cartography Table', 60), a('Loom', 60), a('Cauldron', 60), a('Campfire', 60),
          a('Fletching Table', 85), a('Beacon', 85), a('Respawn Anchor', 85), a('Jukebox', 85),
          a('Crafter', 100), a('Conduit', 100), a('Bell', 100), a('Chiseled Bookshelf', 100),
        ],
      },
      {
        id: 'mc-armor-trims',
        prompt: 'Name a Minecraft Armor Trim or Banner Pattern',
        answers: [
          a('Silence', 10, ['silence armor trim']), a('Ward', 10, ['ward armor trim']), a('Netherite Upgrade', 10),
          a('Rib', 15, ['rib armor trim']), a('Coast', 15, ['coast armor trim']), a('Spire', 15, ['spire armor trim']), a('Vex', 15, ['vex armor trim']),
          a('Sentry', 30, ['sentry armor trim']), a('Dune', 30, ['dune armor trim']), a('Wild', 30, ['wild armor trim']), a('Eye', 30, ['eye armor trim']), a('Tide', 30, ['tide armor trim']), a('Flower Charge', 30),
          a('Snout', 60, ['snout armor trim']), a('Bolt', 60, ['bolt armor trim']), a('Flow', 60, ['flow armor trim', 'flow banner pattern']), a('Creeper Charge', 60), a('Skull Charge', 60), a('Bordure Indented', 60),
          a('Wayfinder', 85, ['wayfinder armor trim']), a('Raiser', 85, ['raiser armor trim']), a('Shaper', 85, ['shaper armor trim']), a('Host', 85, ['host armor trim']), a('Field Masoned', 85),
          a('Thing', 100, ['mojang logo']), a('Globe', 100), a('Piglin', 100, ['snout banner pattern']), a('Guster', 100, ['guster banner pattern']),
        ],
      },
      {
        id: 'mc-advancements',
        prompt: 'Name a Minecraft advancement or achievement',
        answers: [
          a('Taking Inventory', 10), a('Getting Wood', 10), a('Diamonds!', 10, ['diamonds']), a('Stone Age', 10), a('Acquire Hardware', 10),
          a('We Need to Go Deeper', 15), a('Free the End', 15), a('Ice Bucket Challenge', 15), a('Enchanter', 15), a('The End?', 15),
          a('How Did We Get Here?', 30, ['how did we get here']), a('A Furious Cocktail', 30), a('Return to Sender', 30), a('Cover Me with Diamonds', 30), a('Cover Me in Debris', 30), a('Serious Dedication', 30),
          a('Uneasy Alliance', 60), a('Monster Hunter', 60), a('Withering Heights', 60), a('Postmortal', 60), a('Local Brewery', 60), a('Hot Tourist Destinations', 60), a('Not Today, Thank You', 60),
          a('Subspace Bubble', 85), a('Two by Two', 85), a('Adventuring Time', 85), a('Sniper Duel', 85), a('Arbalistic', 85), a('Bullseye', 85), a('The Parrots and the Bats', 85),
          a('Caves & Cliffs', 100), a('Star Trader', 100), a('A Balanced Diet', 100), a('Sound of Music', 100), a('Monsters Hunted', 100), a('Beaconator', 100), a('Sneak 100', 100), a('Blowback', 100),
        ],
      },
      {
        id: 'mc-trial-chambers',
        prompt: 'Name a block, item, or mob from Minecraft Trial Chambers',
        answers: [
          a('Breeze', 10), a('Mace', 10), a('Trial Key', 10),
          a('Trial Spawner', 15), a('Vault', 15), a('Heavy Core', 15), a('Wind Charge', 15),
          a('Bogged', 30), a('Ominous Trial Key', 30), a('Breeze Rod', 30), a('Crafter', 30), a('Ominous Trial Spawner', 30),
          a('Ominous Vault', 60), a('Copper Bulb', 60), a('Copper Grate', 60), a('Ominous Bottle', 60), a('Wind Burst', 60), a('Breach', 60), a('Density', 60),
          a('Flow Armor Trim', 85), a('Bolt Armor Trim', 85), a('Music Disc Creator', 85, ['creator']), a('Tuff Bricks', 85),
          a('Music Disc Precipice', 100, ['precipice']), a('Flow Banner Pattern', 100), a('Guster Banner Pattern', 100), a('Scrape Pottery Sherd', 100), a('Guster Pottery Sherd', 100), a('Flow Pottery Sherd', 100),
        ],
      },
      {
        id: 'mc-aquatic',
        prompt: 'Name an underwater mob, block, or aquatic item in Minecraft',
        answers: [
          a('Dolphin', 10), a('Squid', 10), a('Guardian', 10), a('Drowned', 10), a('Water', 10),
          a('Axolotl', 15), a('Cod', 15), a('Salmon', 15), a('Turtle', 15), a('Kelp', 15),
          a('Elder Guardian', 30), a('Pufferfish', 30), a('Tropical Fish', 30), a('Sponge', 30, ['wet sponge']), a('Trident', 30), a('Magma Block', 30),
          a('Glow Squid', 60), a('Sea Lantern', 60), a('Conduit', 60), a('Coral', 60, ['coral block', 'coral fan', 'tube coral', 'brain coral', 'bubble coral', 'fire coral', 'horn coral']), a('Heart of the Sea', 60), a('Bubble Column', 60),
          a('Nautilus Shell', 85), a('Sea Pickle', 85), a('Seagrass', 85), a('Prismarine', 85, ['prismarine bricks', 'dark prismarine', 'prismarine shard', 'prismarine crystals']), a('Frog', 85),
          a('Tadpole', 100), a('Sniffer Egg', 100), a('Scute', 100, ['turtle scute', 'turtle egg']), a('Dried Kelp Block', 100), a('Nautilus', 100),
        ],
      },
      {
        id: 'mc-copper',
        prompt: 'Name a Copper block or Copper item in Minecraft',
        answers: [
          a('Copper Ingot', 10, ['copper']), a('Copper Ore', 10, ['deepslate copper ore']), a('Block of Copper', 10, ['copper block']),
          a('Lightning Rod', 15), a('Spyglass', 15), a('Brush', 15), a('Raw Copper', 15),
          a('Cut Copper', 30, ['cut copper stairs', 'cut copper slab']), a('Copper Door', 30), a('Copper Bulb', 30),
          a('Copper Grate', 60), a('Copper Trapdoor', 60), a('Chiseled Copper', 60),
          a('Exposed Copper', 85), a('Weathered Copper', 85), a('Oxidized Copper', 85),
          a('Waxed Oxidized Cut Copper Stairs', 100, ['waxed copper', 'waxed block of copper']), a('Raw Copper Block', 100, ['block of raw copper']), a('Copper Golem', 100),
        ],
      },
      {
        id: 'mc-mob-drops',
        prompt: 'Name a mob drop or crafting ingredient in Minecraft',
        answers: [
          a('Rotten Flesh', 10), a('Bone', 10), a('Gunpowder', 10), a('String', 10),
          a('Ender Pearl', 15), a('Leather', 15), a('Feather', 15), a('Slimeball', 15), a('Wool', 15),
          a('Blaze Rod', 30), a('Spider Eye', 30), a('Ghast Tear', 30), a('Ink Sac', 30), a('Bone Meal', 30), a('Arrow', 30),
          a('Magma Cream', 60), a('Phantom Membrane', 60), a('Prismarine Shard', 60, ['prismarine crystals']), a('Wither Skeleton Skull', 60), a('Gold Nugget', 60), a('Iron Ingot', 60),
          a('Shulker Shell', 85), a("Rabbit's Foot", 85, ['rabbits foot', 'rabbit hide']), a('Glow Ink Sac', 85), a('Breeze Rod', 85), a('Totem of Undying', 85, ['totem']),
          a('Armadillo Scute', 100, ['turtle scute']), a('Echo Shard', 100), a('Disc Fragment', 100), a('Nether Star', 100), a('Honeycomb', 100), a('Froglight', 100),
        ],
      },
      {
        id: 'mc-archaeology',
        prompt: 'Name an Archaeology item or Pottery Sherd in Minecraft',
        answers: [
          a('Brush', 10), a('Suspicious Sand', 10), a('Decorated Pot', 10),
          a('Suspicious Gravel', 15), a('Sniffer Egg', 15), a('Trail Ruins', 15),
          a('Skull Pottery Sherd', 30, ['skull sherd']), a('Heart Pottery Sherd', 30, ['heart sherd']), a('Arms Up Pottery Sherd', 30, ['arms up sherd']), a('Torchflower Seeds', 30), a('Pitcher Pod', 30),
          a('Angler Pottery Sherd', 60, ['angler sherd']), a('Archer Pottery Sherd', 60, ['archer sherd']), a('Blade Pottery Sherd', 60, ['blade sherd']), a('Prize Pottery Sherd', 60, ['prize sherd']), a('Miner Pottery Sherd', 60), a('Howl Pottery Sherd', 60),
          a('Brewer Pottery Sherd', 85, ['brewer sherd']), a('Burn Pottery Sherd', 85, ['burn sherd']), a('Danger Pottery Sherd', 85, ['danger sherd']), a('Explorer Pottery Sherd', 85, ['explorer sherd']), a('Sheaf Pottery Sherd', 85), a('Snort Pottery Sherd', 85),
          a('Friend Pottery Sherd', 100), a('Heartbreak Pottery Sherd', 100), a('Mourner Pottery Sherd', 100), a('Plenty Pottery Sherd', 100), a('Shelter Pottery Sherd', 100), a('Flow Pottery Sherd', 100), a('Guster Pottery Sherd', 100), a('Scrape Pottery Sherd', 100),
        ],
      },
      {
        id: 'mc-containers',
        prompt: 'Name a storage or container block in Minecraft',
        answers: [
          a('Chest', 10, ['double chest']), a('Ender Chest', 10), a('Barrel', 10),
          a('Shulker Box', 15), a('Hopper', 15), a('Trapped Chest', 15),
          a('Dispenser', 30), a('Dropper', 30), a('Furnace', 30), a('Blast Furnace', 30), a('Smoker', 30),
          a('Chiseled Bookshelf', 60), a('Decorated Pot', 60), a('Chest Minecart', 60, ['minecart with chest']), a('Chest Boat', 60),
          a('Bundle', 85), a('Jukebox', 85), a('Flower Pot', 85), a('Brewing Stand', 85), a('Campfire', 85),
          a('Hopper Minecart', 100, ['minecart with hopper']), a('Trial Vault', 100, ['vault']), a('Crafter', 100), a('Lectern', 100),
        ],
      },
      {
        id: 'mc-deep-dark',
        prompt: 'Name a block, mob, or item found in the Deep Dark or Ancient City',
        answers: [
          a('Warden', 10), a('Sculk', 10, ['sculk block']), a('Sculk Sensor', 10),
          a('Sculk Shrieker', 15), a('Echo Shard', 15), a('Swift Sneak', 15),
          a('Sculk Catalyst', 30), a('Sculk Vein', 30), a('Reinforced Deepslate', 30), a('Deepslate', 30),
          a('Recovery Compass', 60), a('Disc Fragment', 60), a('Music Disc 5', 60, ['5', 'disc 5']), a('Amethyst', 60, ['amethyst shard']), a('Chest', 60),
          a('Calibrated Sculk Sensor', 85), a('Silence Armor Trim', 85), a('Ward Armor Trim', 85), a('Otherside', 85, ['music disc otherside']), a('Diamond Hoe', 85),
          a('Enchanted Golden Apple', 100), a('Soul Lantern', 100), a('Ice Box', 100, ['packed ice', 'blue ice']), a('Redstone Lamp', 100), a('Candle', 100), a('Snowball', 100),
        ],
      },
      {
        id: 'mc-instruments',
        prompt: 'Name a Note Block instrument or Goat Horn sound in Minecraft',
        answers: [
          a('Piano', 10, ['harp']), a('Bass', 10), a('Drum', 10, ['snare drum', 'bass drum', 'snare']),
          a('Flute', 15), a('Bell', 15), a('Guitar', 15),
          a('Chime', 30, ['chimes']), a('Xylophone', 30), a('Banjo', 30), a('Ponder', 30), a('Clicks and Sticks', 30, ['hat', 'hihat']),
          a('Cow Bell', 60), a('Didgeridoo', 60), a('Bit', 60), a('Sing', 60), a('Seek', 60),
          a('Iron Xylophone', 85), a('Pling', 85), a('Feel', 85), a('Admire', 85),
          a('Call', 100), a('Yearn', 100), a('Dream', 100), a('Creeper Head', 100), a('Zombie Head', 100), a('Skeleton Skull', 100), a('Wither Skeleton Skull', 100), a('Piglin Head', 100), a('Dragon Head', 100),
        ],
      },
      {
        id: 'mc-youtubers',
        prompt: 'Name a famous Minecraft YouTuber or SMP creator',
        answers: [
          a('Technoblade', 10), a('Dream', 10), a('DanTDM', 10), a('Stampy', 10, ['stampylonghead']), a('CaptainSparklez', 10),
          a('TommyInnit', 15), a('Grian', 15), a('Mumbo Jumbo', 15), a('PopularMMOs', 15), a('PrestonPlayz', 15), a('SSundee', 15), a('GeorgeNotFound', 15),
          a('Sapnap', 30), a('Philza', 30, ['ph1lza']), a('Wilbur Soot', 30), a('Tubbo', 30), a('Ranboo', 30), a('Skeppy', 30), a('BadBoyHalo', 30), a('LDShadowLady', 30), a('Smallishbeans', 30), a('Unspeakable', 30), a('Rekrap2', 30),
          a('EthosLab', 60, ['etho']), a('GoodTimesWithScar', 60, ['scar']), a('ImpulseSV', 60), a('BdoubleO100', 60, ['bdubs']), a('GeminiTay', 60), a('PearlescentMoon', 60), a('BajanCanadian', 60), a('JeromeASF', 60), a('AntVenom', 60), a('SethBling', 60), a('PhoenixSC', 60), a('Camman18', 60), a('Wisp', 60),
          a('ClownPierce', 85), a('ParrotX2', 85), a('Spoke', 85), a('Kier and Dev', 85), a('ilmango', 85), a('Xisumavoid', 85), a('Docm77', 85), a('Foolish Gamers', 85), a('Quackity', 85), a('Karl Jacobs', 85), a('Purpled', 85), a('Hannahxxrose', 85),
          a('TapL', 100), a('Fruitberries', 100), a('Feinberg', 100), a('CourieWay', 100), a('SB737', 100), a('wattles', 100), a('Pixlriffs', 100), a('Docm', 100), a('iBallisticSquid', 100), a('SkyDoesMinecraft', 100),
        ],
      },
      {
        id: 'mc-servers-minigames',
        prompt: 'Name a famous Minecraft server, SMP, or minigame',
        answers: [
          a('Hypixel', 10), a('BedWars', 10, ['bed wars']), a('SkyBlock', 10, ['hypixel skyblock']), a('SkyWars', 10),
          a('2b2t', 15), a('The Hive', 15, ['hive']), a('Mineplex', 15), a('Hermitcraft', 15), a('Dream SMP', 15), a('Survival Games', 15, ['hunger games']),
          a('Build Battle', 30), a('Murder Mystery', 30), a('Spleef', 30), a('TNT Run', 30), a('CubeCraft', 30), a('Lifesteal SMP', 30, ['lifesteal']), a('DonutSMP', 30), a('Duels', 30), a('EggWars', 30),
          a('MCC', 60, ['mc championship']), a('Hoplite', 60), a('MCCI', 60, ['mcc island']), a('Origins SMP', 60), a('Empires SMP', 60), a('Parkour Civilization', 60), a('Capture the Flag', 60), a('Hide and Seek', 60), a('The Bridge', 60), a('UHC', 60),
          a('Wynncraft', 85), a('2009', 85, ['earthmc']), a('Minehut', 85), a('Block Hunt', 85), a('Death Run', 85), a('Treasure Wars', 85), a('Zombies', 85), a('Cops and Crims', 85), a('Dropper', 85),
          a('Shotbow', 100), a('Badlion', 100), a('Lunar Network', 100), a('PvP Legacy', 100), a('Minemen Club', 100), a('Origin Realms', 100), a('SciCraft', 100), a('Mindcrack', 100),
        ],
      },
      {
        id: 'mc-updates',
        prompt: 'Name an official major Minecraft update',
        answers: [
          a('Nether Update', 10), a('Caves & Cliffs', 10, ['caves and cliffs']), a('Wild Update', 10, ['the wild update']),
          a('Update Aquatic', 15), a('Village & Pillage', 15, ['village and pillage']), a('Trails & Tales', 15, ['trails and tales']), a('Tricky Trials', 15),
          a('Buzzy Bees', 30), a('Combat Update', 30), a('Redstone Update', 30), a('Adventure Update', 30), a('The Garden Awakens', 30, ['garden awakens']),
          a('World of Color', 60), a('Frostburn Update', 60), a('Bountiful Update', 60), a('Exploration Update', 60), a('Pretty Scary Update', 60), a('Armored Paws', 60), a('Chase the Skies', 60),
          a('Horse Update', 85), a('Halloween Update', 85), a('The Update that Changed the World', 85), a('Bats and Pots', 85), a('Spring to Life', 85),
          a('Seecret Friday', 100), a('Beta 1.8', 100), a('Alpha', 100), a('Infdev', 100), a('Indev', 100), a('Copper Age', 100),
        ],
      },
      {
        id: 'mc-commands',
        prompt: 'Name a Minecraft slash command or gamerule',
        answers: [
          a('gamemode', 10, ['/gamemode']), a('give', 10, ['/give']), a('tp', 10, ['teleport', '/tp', '/teleport']), a('kill', 10, ['/kill']),
          a('summon', 15, ['/summon']), a('time', 15, ['/time', 'time set day']), a('weather', 15, ['/weather']), a('effect', 15, ['/effect']), a('keepInventory', 15, ['keep inventory']),
          a('locate', 30, ['/locate']), a('fill', 30, ['/fill']), a('setblock', 30, ['/setblock']), a('enchant', 30, ['/enchant']), a('clear', 30, ['/clear']), a('seed', 30, ['/seed']), a('difficulty', 30, ['/difficulty']), a('xp', 30, ['experience', '/xp']), a('gamerule', 30, ['/gamerule']),
          a('clone', 60, ['/clone']), a('scoreboard', 60, ['/scoreboard']), a('execute', 60, ['/execute']), a('title', 60, ['/title']), a('say', 60, ['/say']), a('spawnpoint', 60, ['/spawnpoint']), a('spreadplayers', 60), a('mobGriefing', 60), a('doDaylightCycle', 60),
          a('tick', 85, ['/tick']), a('attribute', 85, ['/attribute']), a('particle', 85, ['/particle']), a('playsound', 85, ['/playsound']), a('tellraw', 85, ['/tellraw']), a('advancement', 85, ['/advancement']), a('recipe', 85), a('tag', 85), a('team', 85),
          a('data', 100, ['/data']), a('function', 100, ['/function']), a('schedule', 100, ['/schedule']), a('random', 100, ['/random']), a('damage', 100, ['/damage']), a('ride', 100, ['/ride']), a('forceload', 100), a('doInsomnia', 100), a('randomTickSpeed', 100),
        ],
      },
      {
        id: 'mc-mods',
        prompt: 'Name a famous Minecraft mod, shader, or modpack',
        answers: [
          a('OptiFine', 10), a('Pixelmon', 10), a('Create', 10, ['create mod']), a('RLCraft', 10),
          a('Sodium', 15), a('Cobblemon', 15), a('The Aether', 15, ['aether']), a('Twilight Forest', 15), a('JEI', 15, ['just enough items', 'nei']),
          a('SkyFactory', 30), a('Tinkers Construct', 30, ["tinkers' construct"]), a('Biomes O Plenty', 30), a('Iris', 30, ['iris shaders']), a('BSL Shaders', 30), a('Complementary Shaders', 30), a('Replay Mod', 30), a('JourneyMap', 30), a('Physics Mod', 30),
          a('Applied Energistics 2', 60, ['ae2']), a('Thaumcraft', 60), a('Botania', 60), a('Mekanism', 60), a('Alexs Mobs', 60, ["alex's mobs"]), a('Farmers Delight', 60, ["farmer's delight"]), a('Ice and Fire', 60), a('Distant Horizons', 60), a('Waystones', 60), a('Simple Voice Chat', 60),
          a('GregTech', 85, ['gregtech new horizons', 'gtnh']), a('All the Mods', 85, ['atm9', 'atm10']), a('Better Minecraft', 85, ['better mc']), a('Mowzies Mobs', 85, ["mowzie's mobs"]), a('Litematica', 85), a('WorldEdit', 85), a('Sodium Extra', 85), a('Chisels and Bits', 85),
          a('IndustrialCraft', 100, ['ic2']), a('BuildCraft', 100), a('Orespawn', 100), a('Galacticraft', 100), a('Mystcraft', 100), a('Ender IO', 100), a('Blood Magic', 100), a('Ars Nouveau', 100), a('Terralith', 100),
        ],
      },
      {
        id: 'mc-blocks-decorative',
        prompt: 'Name a colorful or decorative building block in Minecraft',
        answers: [
          a('Wool', 10, ['white wool', 'red wool', 'blue wool']), a('Glass', 10, ['tinted glass']), a('Stained Glass', 10, ['glass pane']), a('Concrete', 10),
          a('Terracotta', 15), a('Bookshelf', 15), a('Quartz Block', 15, ['smooth quartz', 'quartz pillar']), a('Carpet', 15),
          a('Glazed Terracotta', 30), a('Prismarine', 30), a('Amethyst Block', 30, ['block of amethyst']), a('Hay Bale', 30), a('Flower Pot', 30), a('Painting', 30), a('Banner', 30), a('Lantern', 30),
          a('Honeycomb Block', 60), a('Honey Block', 60), a('Slime Block', 60), a('Copper Block', 60), a('Stripped Log', 60, ['stripped oak log']), a('Moss Block', 60), a('Azalea Leaves', 60), a('Item Frame', 60),
          a('Chiseled Bookshelf', 85), a('Decorated Pot', 85), a('Bamboo Mosaic', 85), a('Bone Block', 85), a('Purpur Pillar', 85), a('Sea Lantern', 85), a('Froglight', 85),
          a('Resin Block', 100), a('Calcite', 100), a('Mud Bricks', 100), a('Packed Ice', 100), a('Blue Ice', 100), a('Conduit', 100), a('Armor Stand', 100), a('Lodestone', 100),
        ],
      },
      {
        id: 'mc-items-utility',
        prompt: 'Name a non-weapon utility item in Minecraft',
        answers: [
          a('Ender Pearl', 10), a('Bucket', 10, ['water bucket', 'milk bucket']), a('Torch', 10), a('Compass', 10),
          a('Eye of Ender', 15), a('Elytra', 15), a('Totem of Undying', 15, ['totem']), a('Firework Rocket', 15), a('Saddle', 15), a('Name Tag', 15),
          a('Lead', 30), a('Shears', 30), a('Flint and Steel', 30), a('Clock', 30), a('Map', 30, ['treasure map']), a('Spyglass', 30), a('Bone Meal', 30), a('Book and Quill', 30),
          a('Brush', 60), a('Bundle', 60), a('Bottle o Enchanting', 60, ["bottle o' enchanting", 'xp bottle']), a('Goat Horn', 60), a('Wind Charge', 60), a('Boat', 60), a('Minecart', 60),
          a('Recovery Compass', 85), a('Carrot on a Stick', 85), a('Warped Fungus on a Stick', 85), a('Debug Stick', 85), a('Empty Bottle', 85, ['glass bottle']), a('Paper', 85),
          a('Heart of the Sea', 100), a('Nether Star', 100), a('Echo Shard', 100), a('Knowledge Book', 100), a('Structure Void', 100), a('Jigsaw Block', 100),
        ],
      },
      {
        id: 'mc-village-finds',
        prompt: 'Name something commonly found inside a Minecraft Village',
        answers: [
          a('Villager', 10), a('Iron Golem', 10), a('Bed', 10), a('Hay Bale', 10), a('Chest', 10),
          a('Bell', 15), a('Wheat', 15, ['crops', 'farm']), a('Bread', 15), a('Emerald', 15), a('Crafting Table', 15), a('Furnace', 15),
          a('Cat', 30), a('Torch', 30), a('Composter', 30), a('Lectern', 30), a('Barrel', 30), a('Smoker', 30), a('Blast Furnace', 30), a('Well', 30), a('Church', 30), a('Blacksmith', 30),
          a('Cartography Table', 60), a('Smithing Table', 60), a('Stonecutter', 60), a('Loom', 60), a('Grindstone', 60), a('Fletching Table', 60), a('Brewing Stand', 60), a('Cauldron', 60), a('Carrots', 60), a('Potatoes', 60), a('Beetroot', 60),
          a('Dirt Path', 85, ['grass path', 'path block']), a('Bookcase', 85, ['bookshelf']), a('Iron Armor', 85), a('Obsidian', 85), a('Sapling', 85), a('Flower Pot', 85), a('Saddle', 85),
          a('Wandering Trader', 100), a('Zombie Villager', 100), a('Pumpkin', 100), a('Melon', 100), a('Mossy Cobblestone', 100), a('Cactus', 100),
        ],
      },
      {
        id: 'mc-skins-spinoffs',
        prompt: 'Name an official Minecraft default skin or spin-off character',
        answers: [
          a('Steve', 10), a('Alex', 10),
          a('Jesse', 15, ['minecraft story mode']), a('Reuben', 15), a('Ender Dragon', 15),
          a('Petra', 30), a('Lukas', 30), a('Ivor', 30), a('Noor', 30), a('Sunny', 30), a('Kai', 30),
          a('Ari', 60), a('Zuri', 60), a('Makena', 60), a('Efe', 60), a('Soren', 60), a('Ellegaard', 60), a('Magnus', 60), a('Gabriel', 60), a('Arch-Illager', 60),
          a('Valorie', 85), a('Adrienne', 85), a('Hex', 85), a('Hal', 85), a('Olivia', 85), a('Axel', 85), a('Romeo', 85, ['the admin']),
          a('Foresight', 100), a('Knowledge', 100), a('Action', 100), a('Karl', 100), a('PAMA', 100), a('The Seer', 100), a('The Great Hog', 100),
        ],
      },
      {
        id: 'mc-tame-breed',
        prompt: 'Name an item used to tame, heal, or breed mobs in Minecraft',
        answers: [
          a('Wheat', 10), a('Bone', 10), a('Carrot', 10), a('Seeds', 10, ['wheat seeds']),
          a('Apple', 15), a('Golden Apple', 15), a('Golden Carrot', 15), a('Raw Cod', 15, ['cod', 'fish', 'raw fish']), a('Raw Salmon', 15, ['salmon']), a('Sweet Berries', 15),
          a('Hay Bale', 30), a('Bamboo', 30), a('Sugar', 30), a('Seagrass', 30), a('Tropical Fish', 30, ['bucket of tropical fish']), a('Porkchop', 30, ['raw porkchop', 'cooked porkchop']), a('Beef', 30, ['raw beef', 'steak']),
          a('Glow Berries', 60), a('Dandelion', 60), a('Poppy', 60), a('Melon Seeds', 60), a('Pumpkin Seeds', 60), a('Beetroot', 60), a('Potato', 60), a('Kelp', 60), a('Mutton', 60), a('Chicken', 60, ['raw chicken']),
          a('Spider Eye', 85), a('Rotten Flesh', 85), a('Slimeball', 85), a('Cactus', 85), a('Cookie', 85), a('Rabbit', 85, ['raw rabbit']), a('Warped Fungus', 85), a('Crimson Fungus', 85),
          a('Chorus Fruit', 100), a('Nautilus Shell', 100), a('Pufferfish', 100), a('Torchflower Seeds', 100), a('Armadillo Scute', 100), a('Dried Ghast', 100), a('Snowball', 100),
        ],
      },
    ],
  },
  {
    id: 'fortnite',
    title: 'Fortnite Mode',
    subtitle: 'POIs, Loot, Skins, Mythics & Events',
    description: 'Drop from the Battle Bus and test your Fortnite knowledge across every Chapter, weapon pool, emote, and live event.',
    accent: '#3b82f6',
    badgeText: 'Fortnite',
    prompts: [
      {
        id: 'fn-pois',
        prompt: 'Name a Fortnite named location / POI',
        answers: [
          a('Tilted Towers', 10, ['tilted']), a('Pleasant Park', 10), a('Retail Row', 10), a('Salty Springs', 10),
          a('Loot Lake', 15), a('Lazy Lake', 15), a('Dusty Depot', 15, ['dusty divot']), a('Holly Hedges', 15), a('Steamy Stacks', 15),
          a('Greasy Grove', 30), a('Fatal Fields', 30), a('Sweaty Sands', 30), a('Misty Meadows', 30), a('The Agency', 30, ['agency']), a('Mega City', 30), a('Frenzy Farm', 30), a('Stark Industries', 30), a('Craggy Cliffs', 30), a('Boney Burbs', 30),
          a('Tomato Town', 60, ['tomato temple']), a('Snobby Shores', 60), a('Shifty Shafts', 60), a('Slurpy Swamp', 60), a('Coral Castle', 60), a('Rocky Reels', 60), a('Coney Crossroads', 60), a('Daily Bugle', 60), a('Lazy Lagoon', 60), a('Mount Olympus', 60),
          a('Junk Junction', 85), a('Flush Factory', 85), a('Haunted Hills', 85), a('Moisty Mire', 85), a('Wailing Woods', 85), a('Frenzy Fields', 85), a('Reckless Railways', 85), a('Lonely Lodge', 85), a('Anarchy Acres', 85), a('Colossal Coliseum', 85), a('Grim Gate', 85),
          a('Lucky Landing', 100), a('Sunny Steps', 100), a('Starry Suburbs', 100), a('Rave Cave', 100), a('Faulty Splits', 100), a('Seaport City', 100), a('Catty Corner', 100), a('The Rig', 100), a('The Yacht', 100), a('The Shark', 100), a('The Grotto', 100), a('Dooms Domain', 100, ['dooms courtyard']), a('Shogun Solitude', 100),
        ],
      },
      {
        id: 'fn-shotguns',
        prompt: 'Name a Shotgun in Fortnite',
        answers: [
          a('Pump Shotgun', 10, ['pump', 'spas']), a('Tactical Shotgun', 10, ['tac', 'tac shotgun']),
          a('Combat Shotgun', 15), a('Heavy Shotgun', 15), a('Striker Pump Shotgun', 15, ['striker pump']),
          a('Charge Shotgun', 30), a('Lever Action Shotgun', 30, ['lever shotgun']), a('Havoc Pump Shotgun', 30, ['havoc pump']), a('Double Barrel Shotgun', 30, ['double barrel']), a('Maven Auto Shotgun', 30, ['maven auto', 'auto shotgun']),
          a('Drum Shotgun', 60), a('Gatekeeper Shotgun', 60, ['gatekeeper']), a('Sharp Tooth Shotgun', 60), a('Frenzy Auto Shotgun', 60, ['frenzy auto']), a('Prime Shotgun', 60),
          a('Ranger Shotgun', 85), a('Primal Shotgun', 85), a("Dragon's Breath Shotgun", 85, ['dragons breath']), a('Thunder Shotgun', 85), a('Infiltrator Pump Shotgun', 85), a('Sentinel Pump Shotgun', 85),
          a('Two-Shot Shotgun', 100, ['two shot']), a('Makeshift Shotgun', 100), a('Hammer Pump Shotgun', 100, ['hammer pump']), a('Wood Stake Shotgun', 100), a('Sovereign Shotgun', 100), a('Twinfire Auto Shotgun', 100), a('Oni Shotgun', 100), a('EvoChrome Shotgun', 100),
        ],
      },
      {
        id: 'fn-heals',
        prompt: 'Name a healing or shield item in Fortnite',
        answers: [
          a('Mini Shield Potion', 10, ['minis', 'mini shield', 'mini']), a('Shield Potion', 10, ['big pot', 'shield pot', 'half pot']), a('Medkit', 10, ['med kit']),
          a('Bandage', 15, ['bandages']), a('Chug Jug', 15), a('Chug Splash', 15), a('Slurp Juice', 15),
          a('Flopper', 30), a('Slurpfish', 30), a('Shield Keg', 30), a('Med Mist', 30), a('Bandage Bazooka', 30), a('Apple', 30), a('Small Fry', 30),
          a('Guzzle Juice', 60), a('Slap Juice', 60), a('FlowBerry Fizz', 60, ['flowberry', 'flowberry fizz']), a('Shield Bubble', 60, ['shield bubble jr']), a('Banana', 60), a('Coconut', 60), a('Campfire', 60, ['cozy campfire']),
          a('Shield Mushroom', 85, ['mushroom', 'slurp mushroom']), a('Chili Chug Splash', 85), a('Pizza Party', 85, ['pizza']), a('Nuka-Cola', 85, ['nuka cola']), a('Medallion', 85, ['cactus']), a('Corn', 85),
          a('Klomberry', 100), a('Slap Berry', 100), a('Thermal Fish', 100), a('Vendetta Flopper', 100), a('Midas Flopper', 100), a('Cabbage', 100), a('Shield Fish', 100), a('Meat', 100), a('Zero Point Fish', 100), a('Sprite', 100, ['water sprite']),
        ],
      },
      {
        id: 'fn-mobility',
        prompt: 'Name a Fortnite mobility or traversal item',
        answers: [
          a('Shockwave Grenade', 10, ['shockwave', 'shockwaves']), a('Grappler', 10), a('Launch Pad', 10, ['jump pad']),
          a('Impulse Grenade', 15, ['impulse']), a('Crash Pad', 15, ['crash pad jr']), a('Jetpack', 15), a('Shockwave Hammer', 15),
          a('Kinetic Blade', 30), a('Spider-Man Web-Shooters', 30, ['web shooters']), a('Balloons', 30), a('Rift-To-Go', 30, ['rift to go', 'rift']),
          a('Grapple Glove', 60), a('ODM Gear', 60), a('Nitro Fists', 60, ['nitro splash']), a('FlowBerry', 60, ['flowberry fizz']), a('Bounce Pad', 60, ['bouncer']), a('Typhoon Blade', 60), a('Void Oni Mask', 60),
          a('Shadow Bomb', 85), a('Pepper', 85, ['chili pepper', 'hop rock']), a('Grapple Blade', 85), a('Chains of Hades', 85), a('Witch Broom', 85), a('Wings of Icarus', 85), a('Kinetic Ore', 85),
          a('Flint-Knock Pistol', 100, ['flintknock']), a('Hop Rock Dualies', 100), a('Nimbus Cloud', 100), a('Airbending Scroll', 100), a('Hoverboard', 100, ['driftboard']), a('Ice Grappler', 100), a('Silver Surfer Surfboard', 100), a('Witch Broomstick', 100), a('Shuri Black Panther Claws', 100),
        ],
      },
      {
        id: 'fn-original-skins',
        prompt: 'Name an original Fortnite skin (no collabs)',
        answers: [
          a('Peely', 10, ['agent peely']), a('Jonesy', 10, ['agent jones', 'default']), a('Renegade Raider', 10), a('Fishstick', 10),
          a('Midas', 15), a('Drift', 15), a('Skull Trooper', 15), a('Black Knight', 15), a('Aura', 15), a('Ghoul Trooper', 15), a('Ramirez', 15),
          a('Omega', 30), a('Raven', 30), a('Brite Bomber', 30), a('Cuddle Team Leader', 30), a('Meowscles', 30), a('Dark Bomber', 30), a('Nog Ops', 30), a('Galaxy', 30), a('Ikonik', 30),
          a('Ruby', 60), a('Crystal', 60), a('Lynx', 60), a('Calamity', 60), a('Sparkle Specialist', 60), a('The Reaper', 60), a('Raptor', 60), a('Siren', 60), a('Focus', 60), a('Mancake', 60),
          a('Guff', 85), a('Skye', 85), a('Catalyst', 85), a('Ragnarok', 85), a('Hybrid', 85), a('Ice King', 85), a('Brutus', 85), a('TNTina', 85), a('Fable', 85), a('Dire', 85), a('Rox', 85),
          a('Tender Defender', 100), a('Bushranger', 100), a('Beef Boss', 100), a('Tomatohead', 100), a('Cluck', 100), a('Kit', 100), a('Kondor', 100), a('Evie', 100), a('Blue Squire', 100), a('Aerial Assault Trooper', 100), a('Chaos Agent', 100),
        ],
      },
      {
        id: 'fn-collabs',
        prompt: 'Name a Fortnite collaboration / crossover skin',
        answers: [
          a('Spider-Man', 10, ['spiderman', 'miles morales']), a('Goku', 10, ['son goku']), a('Darth Vader', 10), a('Batman', 10),
          a('Naruto', 15), a('Master Chief', 15), a('Kratos', 15), a('John Wick', 15), a('Iron Man', 15), a('Thanos', 15), a('Wolverine', 15),
          a('Travis Scott', 30), a('Deadpool', 30), a('The Mandalorian', 30, ['mandalorian']), a('Gojo', 30, ['satoru gojo']), a('Eminem', 30), a('Superman', 30), a('Captain America', 30), a('Harley Quinn', 30), a('Joker', 30), a('Sasuke', 30),
          a('Peter Griffin', 60), a('Solid Snake', 60), a('Lara Croft', 60), a('Vegeta', 60), a('Aang', 60), a('Omni-Man', 60), a('Deku', 60, ['izuku midoriya']), a('Eren Jaeger', 60), a('Kakashi', 60), a('Venom', 60), a('Hulk', 60), a('Thor', 60), a('Boba Fett', 60), a('Michael Myers', 60),
          a('Doom Slayer', 85), a('Isaac Clarke', 85), a('Geralt of Rivia', 85, ['geralt']), a('Chun-Li', 85), a('Ryu', 85), a('Leon Kennedy', 85), a('Jack Skellington', 85), a('Goku Black', 85), a('Yuji Itadori', 85), a('SpongeBob', 85), a('Optimus Prime', 85), a('Indiana Jones', 85), a('Rick Sanchez', 85),
          a('Alan Wake', 100), a('Aloy', 100), a('Ezio Auditore', 100, ['ezio']), a('Kelsier', 100, ['mistborn']), a('El Chapulin Colorado', 100), a('Gildedguy', 100), a('Robocop', 100), a('Ash Williams', 100), a('Chris Redfield', 100), a('Bruno Mars', 100), a('Godzilla', 100),
        ],
      },
      {
        id: 'fn-ars',
        prompt: 'Name an Assault Rifle in Fortnite',
        answers: [
          a('Scar', 10, ['assault rifle', 'gold scar', 'm4']), a('Burst Assault Rifle', 10, ['famas', 'burst', 'aug']),
          a('MK-Seven Assault Rifle', 15, ['mk7', 'mk seven', 'mk 7']), a('Heavy Assault Rifle', 15, ['ak', 'ak47']), a('Tactical Assault Rifle', 15),
          a('Suppressed Assault Rifle', 30, ['silenced ar']), a('Striker AR', 30, ['striker assault rifle']), a('Red-Eye Assault Rifle', 30, ['red eye']), a('Twin-Mag Assault Rifle', 30, ['twin mag']), a('MK-Alpha Assault Rifle', 30, ['mk alpha']),
          a('Infantry Rifle', 60), a('Hammer Assault Rifle', 60), a('Ranger Assault Rifle', 60), a('Combat Assault Rifle', 60), a('Havoc Suppressed AR', 60, ['havoc ar']), a('Holo Twister Assault Rifle', 60, ['holo twister']),
          a('Flapjack Rifle', 85), a('Thermal Scoped AR', 85, ['scoped ar']), a('Pulse Rifle', 85, ['overclocked pulse rifle']), a('Primal Rifle', 85), a('Makeshift Rifle', 85), a('Fury Assault Rifle', 85),
          a('Nemesis AR', 100), a('Warforged Assault Rifle', 100), a('Enforcer AR', 100), a('Stark Industries Energy Rifle', 100), a('Sideways Rifle', 100), a('EvoChrome Burst Rifle', 100), a('Modular Striker AR', 100),
        ],
      },
      {
        id: 'fn-emotes',
        prompt: 'Name a Fortnite emote or dance',
        answers: [
          a('Default Dance', 10, ['dance moves']), a('Take the L', 10), a('Floss', 10, ['the floss']),
          a('Orange Justice', 15), a('Griddy', 15, ['get griddy']), a('Boogie Down', 15), a('Hype', 15), a('The Worm', 15, ['worm']),
          a('Electro Shuffle', 30), a('Best Mates', 30), a('Laugh It Up', 30, ['donkey laugh']), a('Slick', 30), a('Star Power', 30), a('Jubilation', 30), a('Wave', 30),
          a('Scenario', 60), a('Fresh', 60), a('Infinite Dab', 60, ['dab']), a('Ride the Pony', 60), a('Tidy', 60), a('Party Hips', 60), a('Renegade', 60), a('Never Gonna', 60),
          a('Zany', 85), a('Rambunctious', 85), a('Billy Bounce', 85), a('Out West', 85), a('Freemix', 85), a('True Heart', 85), a('Electro Swing', 85), a('Twist', 85),
          a('Pop Lock', 100), a('Reanimated', 100), a('Pumpernickel', 100), a('T-Pose', 100), a('Boneless', 100), a('Squat Kick', 100), a('Hot Marat', 100), a('Crabby', 100), a('Conga', 100),
        ],
      },
      {
        id: 'fn-vehicles',
        prompt: 'Name a vehicle in Fortnite',
        answers: [
          a('Shopping Cart', 10), a('ATK', 10, ['all terrain kart', 'golf cart']), a('Whiplash', 10, ['sports car', 'car']),
          a('Quadcrasher', 15), a('Plane', 15, ['x-4 stormwing', 'stormwing']), a('B.R.U.T.E.', 15, ['mech', 'brute']),
          a('Baller', 30, ['the baller']), a('Motorboat', 30, ['boat']), a('Dirt Bike', 30, ['motorcycle']), a('Choppa', 30, ['helicopter']), a('Prevalent', 30, ['sedan']),
          a('Driftboard', 60, ['hoverboard']), a('Mudflap', 60, ['semi truck', 'truck']), a('Bear', 60, ['pickup truck']), a('Octane', 60), a('Reboot Van', 60),
          a('Cannon', 85, ['pirate cannon']), a('UFO', 85, ['saucer']), a('Battle Bus', 85, ['armored battle bus']), a('Kinetic Surfboard', 85), a('G-Wagon', 85, ['suv', 'grandeur trail smasher']),
          a('Rogue Bike', 100), a('Nitro Fang', 100), a('Taxi', 100), a('IO Titan Tank', 100, ['tank']), a('TrailSmasher', 100), a('Victory Crown Boat', 100), a('Lockjaw', 100),
        ],
      },
      {
        id: 'fn-mythics',
        prompt: 'Name a Fortnite Mythic weapon or item',
        answers: [
          a("Midas' Drum Gun", 10, ['drum gun', 'midas drum gun']), a('Infinity Blade', 10),
          a("Skye's Assault Rifle", 15, ['skyes scar', 'skye scar']), a("Brutus' Minigun", 15, ['minigun', 'brutus minigun']), a("Meowscles' Peow Peow Rifle", 15, ['peow peow rifle']), a('Iron Man Repulsors', 15),
          a('Infinity Gauntlet', 30, ['thanos gauntlet']), a('Lightsaber', 30), a('Kamehameha', 30), a('Overclocked Pulse Rifle', 30), a('Spider-Man Web-Shooters', 30), a("Doctor Doom's Arcane Gauntlets", 30, ['doom gauntlets']),
          a("Foundation's MK-Seven", 60), a("TNTina's Ka-Boom Bow", 60, ['kaboom bow']), a("Ocean's Bottomless Chug Jug", 60, ['bottomless chug jug']), a("Gunnar's Stinger SMG", 60), a("Wolverine's Claws", 60), a('Deku Smash', 60), a('Havoc Pump Shotgun', 60),
          a("Slone's Burst Assault Rifle", 85), a("Kit's Charge Shotgun", 85), a("Kit's Shockwave Launcher", 85), a('Thunderbolt of Zeus', 85), a('Mythic Goldfish', 85), a("Spire Assassin's Primal Shotgun", 85),
          a("Jules' Glider Gun", 100), a('Hollow Purple', 100), a("Megalo Don's Nitro Fists", 100), a("Herald's Burst Rifle", 100), a('Waterbending', 100), a("Deadpool's Hand Cannons", 100), a("Thor's Mjolnir Strike", 100), a('Chains of Hades', 100),
        ],
      },
      {
        id: 'fn-events',
        prompt: 'Name a Fortnite Live Event',
        answers: [
          a('The End', 10, ['black hole']), a('Travis Scott', 10, ['astronomical']), a('Galactus', 10, ['devourer of worlds']),
          a('Marshmello', 15), a('Rocket Launch', 15, ['the rocket', 'blast off']), a('Kevin the Cube', 15, ['cube event', 'butterfly event']),
          a('The Final Showdown', 30, ['mech vs monster', 'monster vs robot', 'cattus vs doggus']), a('The Device', 30, ['doomsday']), a('Collision', 30), a('Doomsday', 30),
          a('The Big Bang', 60), a('Fracture', 60), a('Operation: Sky Fire', 60, ['sky fire']), a('Rift Tour', 60, ['ariana grande']), a('Remix', 60),
          a('Ice Storm', 85, ['ice king']), a('The Unvaulting', 85, ['unvaulting']), a('Remix: The Finale', 85, ['juice wrld', 'snoop dogg']), a('Absolute Doom', 85, ['doctor doom']),
          a('Zero Crisis Finale', 100), a('Star Wars Live Event', 100, ['risky reels']), a("Pandora's Box", 100), a('New Years Eve', 100),
        ],
      },
      {
        id: 'fn-snipers',
        prompt: 'Name a Sniper or Marksman Rifle in Fortnite',
        answers: [
          a('Bolt-Action Sniper', 10, ['bolt sniper', 'bolt']), a('Heavy Sniper Rifle', 10, ['heavy sniper', 'barrett']),
          a('Hunting Rifle', 15), a('Reaper Sniper Rifle', 15, ['reaper', 'reaper sniper']),
          a('Semi-Auto Sniper', 30), a('Suppressed Sniper', 30, ['silenced sniper']), a('Rail Gun', 30),
          a('DMR', 60, ['cobra dmr', 'tactical dmr']), a('Boom Sniper Rifle', 60, ['boom sniper']), a("Dragon's Breath Sniper", 60, ['dragons breath sniper']),
          a('Storm Scout Sniper', 85, ['storm scout']), a('Automatic Sniper Rifle', 85, ['auto sniper']), a('Hunter Bolt-Action', 85, ['hunter bolt']), a('Lever Action Rifle', 85),
          a('Zapotron', 100), a('Ex-Caliber Rifle', 100), a('Falcon Eye Sniper', 100), a('Thermal DMR', 100), a('Huntress DMR', 100), a('Heavy Impact Sniper', 100),
        ],
      },
      {
        id: 'fn-smgs',
        prompt: 'Name an SMG in Fortnite',
        answers: [
          a('P90', 10, ['compact smg']), a('Submachine Gun', 10, ['smg', 'mp5']),
          a('Tactical SMG', 15, ['tac smg']), a('Drum Gun', 15), a('Stinger SMG', 15),
          a('Rapid Fire SMG', 30), a('Suppressed SMG', 30, ['silenced smg']), a('Combat SMG', 30),
          a('Twin-Mag SMG', 60, ['twin mag smg']), a('Thunder Burst SMG', 60), a('Hyper SMG', 60), a('Veiled Precision SMG', 60),
          a('Charge SMG', 85), a('Burst SMG', 85), a('Harbinger SMG', 85), a('Surgefire SMG', 85),
          a('Machine SMG', 100), a('Primal SMG', 100), a('Makeshift SMG', 100), a('Run N Gun SMG', 100), a('Dual Micro SMGs', 100),
        ],
      },
      {
        id: 'fn-pistols',
        prompt: 'Name a Pistol or Revolver in Fortnite',
        answers: [
          a('Pistol', 10, ['tactical pistol']), a('Hand Cannon', 10, ['deagle', 'desert eagle']), a('Revolver', 10),
          a('Dual Pistols', 15, ['dualies']), a('Suppressed Pistol', 15, ['silenced pistol']),
          a('Flint-Knock Pistol', 30, ['flintknock']), a('Mammoth Pistol', 30),
          a('Six Shooter', 60), a('Scoped Revolver', 60), a('Shadow Tracker', 60), a('Ranger Pistol', 60),
          a('Lock On Pistol', 85), a('Monarch Pistol', 85), a('Combat Pistol', 85), a('Sidearm Pistol', 85),
          a('Torch Pistol', 100), a('Primal Pistol', 100), a('Makeshift Revolver', 100), a('Hop Rock Dualies', 100), a('Flight-Knock Pistol', 100),
        ],
      },
      {
        id: 'fn-throwables',
        prompt: 'Name an explosive weapon or throwable in Fortnite',
        answers: [
          a('Rocket Launcher', 10, ['rpg']), a('Grenade', 10, ['frags']), a('Boogie Bomb', 10), a('Shockwave Grenade', 10, ['shockwave']),
          a('Clinger', 15), a('Stink Bomb', 15), a('Grenade Launcher', 15), a('Impulse Grenade', 15),
          a('C4', 30, ['remote explosives']), a('Quad Launcher', 30), a('Port-a-Fort', 30, ['port a fort', 'port a bunker', 'port a fortress']), a('Chug Splash', 30),
          a('Junk Rift', 60), a('Firefly Jar', 60), a('Guided Missile', 60), a('Proximity Grenade Launcher', 60), a('Shockwave Launcher', 60),
          a('Dynamite', 85), a('Bottle Rockets', 85), a('EMP Grenade', 85, ['shield breaker emp']), a('Anvil Rocket Launcher', 85), a('Pumpkin Launcher', 85),
          a('Air Strike', 100), a('Decoy Grenade', 100), a('Cluster Clinger', 100), a('Snowball Launcher', 100), a('Egg Launcher', 100), a('Boom Box', 100),
        ],
      },
      {
        id: 'fn-exotics',
        prompt: 'Name a Fortnite Exotic weapon',
        answers: [
          a('The Dub', 10), a('Boom Sniper Rifle', 15, ['boom sniper']), a('Shadow Tracker', 15),
          a('Hop Rock Dualies', 30), a('Chili Chug Splash', 30), a('Heisted Accelerant Shotgun', 30, ['accelerant shotgun']), a('Heisted Run N Gun SMG', 30),
          a('Heisted Blink Mag SMG', 60), a('Heisted Explosive Assault Rifle', 60, ['explosive red eye']), a('Dragon Breath Sniper', 60, ["dragon's breath sniper"]), a('Heisted Breacher Shotgun', 60),
          a('Storm Scout', 85), a('Night Hawk', 85), a('Marksman Six Shooter', 85), a('Burst Quad Launcher', 85), a('Icy Grappler', 85),
          a('Unstable Bow', 100), a('Frozen SMG', 100), a('Flight-Knock Pistol', 100), a('Grappler Bow', 100), a('Lawless Slap Cannon', 100), a('Trinity Assault Rifle', 100),
        ],
      },
      {
        id: 'fn-traps-utilities',
        prompt: 'Name a Fortnite trap, turret, or utility item',
        answers: [
          a('Damage Trap', 10, ['spike trap', 'trap']), a('Cozy Campfire', 15, ['campfire']), a('Bush', 15), a('Launch Pad', 15, ['jump pad']),
          a('Bounce Pad', 30, ['bouncer']), a('Chiller Trap', 30, ['chiller']), a('Shield Bubble', 30, ['shield bubble jr']), a('Port-a-Bunker', 30, ['port a bunker']), a('Port-a-Fort', 30, ['port a fort', 'port a fortress']),
          a('Armored Wall', 60), a('Turret', 60, ['mounted turret', 'business turret', 'auto turret']), a('Crash Pad', 60, ['crash pad jr']), a('Flare Gun', 60), a('Recon Scanner', 60),
          a('Poison Dart Trap', 85), a('Zapper Trap', 85), a('Sneaky Snowman', 85, ['snowman']), a('Upgrade Bench', 85), a('Fire Trap', 85), a('Chiller Grenade', 85),
          a('Cardboard Box', 100, ['creepin cardboard']), a('Decoy', 100), a('Shield Keg', 100), a('Ceiling Zapper', 100), a('Wall Dynamo', 100), a('Ice Trap', 100), a('Freeze Trap', 100),
        ],
      },
      {
        id: 'fn-wildlife',
        prompt: 'Name a wild animal or creature in Fortnite',
        answers: [
          a('Wolf', 10, ['wolves']), a('Boar', 10), a('Klombo', 10),
          a('Shark', 15, ['loot shark']), a('Chicken', 15), a('Frog', 15), a('Llama', 15, ['supply llama', 'pinata']),
          a('Raptor', 30, ['velociraptor']), a('Crow', 30), a('Fish', 30, ['flopper', 'slurpfish']), a('Cube Monster', 30, ['fiend', 'ice fiend']),
          a('Firefly', 60, ['fireflies']), a('Jellyfish', 60), a('Chrome Wildlife', 60), a('Shadow Midas', 60),
          a('Caretaker', 85), a('Sprite', 85, ['air sprite', 'water sprite', 'earth sprite']), a('Butterfly', 85, ['rift butterfly']),
          a('Krakens', 100, ['leviathan']), a('Gnome', 100), a('Coral Buddy', 100, ['coral buddies']), a('Mecha', 100),
        ],
      },
      {
        id: 'fn-modes',
        prompt: 'Name a Fortnite game mode or LTM',
        answers: [
          a('Battle Royale', 10, ['br', 'solo', 'duos', 'trios', 'squads']), a('Zero Build', 10), a('Creative', 10),
          a('Save the World', 15, ['stw']), a('Team Rumble', 15), a('Reload', 15), a('Fortnite OG', 15, ['og']),
          a('Fortnite Festival', 30, ['festival']), a('LEGO Fortnite', 30), a('Rocket Racing', 30), a('50v50', 30), a('Ranked', 30, ['arena']),
          a('Floor Is Lava', 60), a('Solid Gold', 60), a('Playground', 60, ['battle lab']), a('Close Encounters', 60), a('High Explosives', 60),
          a('Food Fight', 85), a('Getaway', 85, ['the getaway']), a('Air Royale', 85), a('Endgame', 85), a('Blitz', 85),
          a('Impostors', 100), a('One Shot', 100), a("Wick's Bounty", 100, ['wicks bounty']), a('Ballistic', 100), a('Disco Domination', 100), a('Sneaky Silencers', 100),
        ],
      },
      {
        id: 'fn-chapters',
        prompt: 'Name a Fortnite Chapter or Season theme',
        answers: [
          a('Chapter 1', 10, ['og', 'fortnite og']), a('Chapter 2', 10), a('Chapter 3', 10), a('Chapter 4', 10), a('Chapter 5', 10), a('Chapter 6', 10),
          a('Marvel', 15, ['nexus war', 'absolute doom']), a('Spy Season', 15, ['top secret', 'chapter 2 season 2']), a('Primal', 15), a('Season X', 15, ['season 10']),
          a('Mega', 30), a('Wrecked', 30), a('Myths & Mortals', 30), a('Alien Invasion', 30, ['invasion']), a('Underground', 30),
          a('Vibin', 60), a('Paradise', 60), a('Wilds', 60), a('Remix', 60, ['chapter 2 remix']), a('Last Resort', 60), a('Resistance', 60),
          a('Splashdown', 85), a('Zero Point', 85), a('Cubed', 85), a('Flipped', 85), a('Fortnitemares', 85), a('Winterfest', 85),
          a('Collision', 100), a('Galactic Battle', 100), a('Hunters', 100), a('Lawless', 100), a('Worlds Collide', 100), a('Darkness Rises', 100),
        ],
      },
      {
        id: 'fn-pickaxes',
        prompt: 'Name a famous Fortnite Pickaxe / Harvesting Tool',
        answers: [
          a('Star Wand', 10), a('Reaper', 10, ['scythe']), a('Candy Axe', 10),
          a('Leviathan Axe', 15), a('Harley Hitter', 15), a('Default Pickaxe', 15), a('Pick Squeak', 15),
          a('Ice Breaker', 30), a('Vision', 30), a('Studded Axe', 30), a('Minty Pickaxe', 30, ['merry mint axe']), a('Driver', 30),
          a('Crowbar', 60), a('Spectral Axe', 60), a('Gold Crow', 60), a('Catwoman Grappling Claw', 60), a('Cold Snap', 60),
          a('AC/DC', 85, ['acdc']), a("Raider's Revenge", 85, ['raiders revenge']), a('Trusty No. 2', 85), a('Batsickle', 85), a('Rainbow Smash', 85),
          a('Axe of Champions', 100, ['fncs pickaxe']), a('Lucky', 100), a('Chomp Jr.', 100), a('Disco Brawl', 100), a('Permafrost', 100), a('Galaxy Disc', 100),
        ],
      },
      {
        id: 'fn-backblings',
        prompt: 'Name a famous Fortnite Back Bling',
        answers: [
          a('Black Shield', 10), a('Love Wings', 10), a('Sun Sprout', 10),
          a('Cuddle Bow', 15), a('Wolfpack', 15), a('Claptrap', 15), a('Royale Shield', 15),
          a('Ghost Portal', 30), a('Scaly', 30), a('Backup Plan', 30), a('Starcrest Shift', 30), a('Rainbow Clover', 30), a('Frozen Shroud', 30),
          a('Red Shield', 60), a('Frozen Love Wings', 60), a('Baby Yoda', 60, ['grogu', 'the child']), a('Dark Matter', 60), a('Enduring Cape', 60),
          a('Six String', 85), a('Brite Bag', 85), a('Dusk Wings', 85), a('Shattered Wing', 85), a('Raptor Satchel', 85),
          a('Rust Bucket', 100), a('Catalyst', 100), a('Spectral Spine', 100), a('Dark Bag', 100), a('Cretaceous', 100), a('Oozing', 100),
        ],
      },
      {
        id: 'fn-gliders',
        prompt: 'Name a famous Fortnite Glider',
        answers: [
          a('Victory Umbrella', 10, ['umbrella', 'the umbrella']), a('Mako', 10), a('Travis Scott', 10, ['astroworld cyclone']),
          a('Frostwing', 15), a('Millennium Falcon', 15), a('Snowflake', 15), a('Default Glider', 15),
          a('Paper Parasol', 30), a('John Wick Umbrella', 30, ['one shot umbrella', 'one shot']), a('Hot Ride', 30), a('Shenron', 30),
          a('Coral Cruiser', 60), a('Dragacorn', 60), a('Laser Chomp', 60), a('Royal Dragon', 60), a('Web-Chute', 60),
          a('Founders Umbrella', 85), a('Get Down!', 85), a('High Octane', 85), a('Cloud Llama Board', 85), a('Appa', 85),
          a('Storm Sail', 100), a('Webrella', 100), a('Beskar Umbrella', 100), a('Flappy Flyer', 100), a('Cuddly Cloudcruiser', 100), a('Sir Glider the Brave', 100),
        ],
      },
      {
        id: 'fn-bosses',
        prompt: 'Name a Fortnite Boss or storyline NPC',
        answers: [
          a('Midas', 10), a('Doctor Doom', 10, ['doom']), a('Jonesy', 10, ['agent jones']),
          a('Brutus', 15), a('Meowscles', 15), a('Peter Griffin', 15), a('Zeus', 15), a('Iron Man', 15),
          a('Skye', 30), a('TNTina', 30), a('Slone', 30, ['doctor slone']), a('The Foundation', 30, ['foundation']), a('Wolverine', 30), a('Kado Thorne', 30),
          a('Gunnar', 60), a('Hades', 60), a('Cerberus', 60), a('Ares', 60), a('Megalo Don', 60), a('Emma Frost', 60), a('Mysterio', 60),
          a('Ocean', 85), a('Jules', 85), a('Kit', 85), a('Darth Vader', 85), a('The Herald', 85), a('Montague', 85), a('Oscar', 85), a('Nisha', 85),
          a('Ruckus', 100), a('Raz', 100), a('Geno', 100), a('Highcard', 100), a('Valeria', 100), a('The Ageless', 100), a('Spire Assassin', 100), a('Huntmaster Saber', 100),
        ],
      },
      {
        id: 'fn-bows',
        prompt: 'Name a Bow or Crossbow in Fortnite',
        answers: [
          a('Boom Bow', 10), a('Shockwave Bow', 10, ['mechanical shockwave bow']), a('Mechanical Bow', 15),
          a('Stink Bow', 15, ['primal stink bow']), a('Flame Bow', 30, ['primal flame bow']), a('Primal Bow', 30), a('Mechanical Explosive Bow', 30, ['explosive bow']),
          a('Crossbow', 60), a("Cupid's Crossbow", 60, ['cupids crossbow']), a('Dual Fiend Hunters', 60), a("TNTina's Ka-Boom Bow", 60, ['kaboom bow']),
          a('Unstable Bow', 85), a('Grappler Bow', 85), a('Hawkeye Bow', 85),
          a('Splinter Bow', 100), a('Makeshift Bow', 100), a('Fiend Hunter Crossbow', 100),
        ],
      },
      {
        id: 'fn-chapter1-pois',
        prompt: 'Name a classic Chapter 1 Fortnite location',
        answers: [
          a('Tilted Towers', 10, ['tilted']), a('Pleasant Park', 10), a('Retail Row', 10),
          a('Loot Lake', 15), a('Salty Springs', 15), a('Dusty Depot', 15, ['dusty divot']),
          a('Tomato Town', 30, ['tomato temple']), a('Greasy Grove', 30), a('Fatal Fields', 30), a('Lazy Links', 30), a('Lazy Lagoon', 30),
          a('Snobby Shores', 60), a('Shifty Shafts', 60), a('Risky Reels', 60), a('Paradise Palms', 60), a('Wailing Woods', 60), a('Moisty Mire', 60),
          a('Junk Junction', 85), a('Haunted Hills', 85), a('Flush Factory', 85), a('Anarchy Acres', 85), a('Lonely Lodge', 85), a('Happy Hamlet', 85),
          a('Lucky Landing', 100), a('Frosty Flights', 100), a('Sunny Steps', 100), a('Polar Peak', 100), a('Pressure Plant', 100), a('Starry Suburbs', 100), a('Neo Tilted', 100),
        ],
      },
      {
        id: 'fn-chapter5-pois',
        prompt: 'Name a Chapter 4 or Chapter 5 Fortnite POI',
        answers: [
          a('Mega City', 10), a('Mount Olympus', 10), a('Fencing Fields', 10),
          a('Snooty Steppes', 15), a('Grim Gate', 15), a('Lavish Lair', 15), a('Doomstadt', 15),
          a('Reckless Railways', 30), a('Grand Glacier', 30), a('Slappy Shores', 30), a('Faulty Splits', 30), a('The Raft', 30), a('Castle Doom', 30),
          a('The Underworld', 60), a("Rebel's Roost", 60, ['rebels roost']), a('Classy Courts', 60), a('Anvil Square', 60), a('Sanguine Suites', 60), a('Restored Reels', 60),
          a('Brutal Bastion', 85), a('Shattered Slabs', 85), a('Nitrodrome', 85), a('Redline Rig', 85), a('Frenzy Fields', 85), a('Eclipsed Estate', 85), a('Sandy Steppes', 85),
          a('Kenjutsu Crossing', 100), a('Rumble Ruins', 100), a('Shady Stilts', 100), a('Creeky Compound', 100), a("Brawler's Battleground", 100), a('Knotty Nets', 100), a('Lonely Labs', 100), a('Brutal Beachhead', 100),
        ],
      },
      {
        id: 'fn-icon-series',
        prompt: 'Name a Fortnite Icon Series creator, musician, or athlete',
        answers: [
          a('Ninja', 10), a('Travis Scott', 10), a('Marshmello', 10),
          a('SypherPK', 15), a('MrBeast', 15), a('Ariana Grande', 15), a('LeBron James', 15), a('The Weeknd', 15), a('Juice WRLD', 15),
          a('Lachlan', 30), a('Loserfruit', 30), a('LazarBeam', 30), a('Billie Eilish', 30), a('Eminem', 30), a('Lady Gaga', 30), a('Ice Spice', 30),
          a('Bugha', 60), a('TheGrefg', 60), a('Nick Eh 30', 60), a('Clix', 60), a('Snoop Dogg', 60), a('Shaquille O Neal', 60, ['shaq']), a('Lionel Messi', 60, ['messi']),
          a('Chica', 85), a('Ali-A', 85, ['ali a']), a('Neymar Jr', 85), a('Patrick Mahomes', 85), a('Metallica', 85), a('Lewis Hamilton', 85), a('Chloe Kim', 85),
          a('Silk Sonic', 100), a('Karol G', 100), a('Flakes Power', 100), a('Rubius', 100), a('Giannis Antetokounmpo', 100), a('Bruno Mars', 100), a('Naomi Osaka', 100), a('Harry Kane', 100), a('Marco Reus', 100),
        ],
      },
      {
        id: 'fn-resources',
        prompt: 'Name a Fortnite building material or in-match currency',
        answers: [
          a('Wood', 10), a('Brick', 10, ['stone']), a('Metal', 10, ['steel']),
          a('Gold Bars', 15, ['gold', 'bars']), a('V-Bucks', 15, ['vbucks']),
          a('Battle Stars', 30), a('Ammo', 30), a('Wood Planks', 30),
          a('Mechanical Parts', 60), a('Animal Bones', 60), a('Dill Bits', 60),
          a('Nuts and Bolts', 85), a('Cube Parts', 85), a('Sunbeam', 85),
          a('Alien Artifacts', 100), a('Omni Chips', 100), a('Keys', 100, ['vault keycard', 'keycard']), a('Shadowbrief', 100),
        ],
      },
      {
        id: 'fn-medallions',
        prompt: 'Name a Fortnite Boss Medallion or Reality Augment',
        answers: [
          a('Siphon Medallion', 10), a('Cerberus Medallion', 10), a('Zeus Medallion', 15),
          a('Ares Medallion', 15), a('Hades Medallion', 30), a('Soaring Sprints', 30), a('Peter Griffin Medallion', 30), a('Nisha Medallion', 30),
          a('Aerialist', 60), a('Storm Mark', 60), a('Party Time', 60), a('Megalo Don Medallion', 60), a('Doctor Doom Medallion', 60), a('Oscars Medallion', 60),
          a('Mechanical Archer', 85), a('Rifle Recycle', 85), a('Parkour', 85), a('Ringmaster Scarr Medallion', 85), a('Emma Frost Medallion', 85), a('Shogun X Medallion', 85),
          a('Forecast', 100), a('Bush Warrior', 100), a('Bloodhound', 100), a('Keymaster', 100), a('Mysterio Medallion', 100), a('Machinist Medallion', 100), a('Light Fingers', 100),
        ],
      },
      {
        id: 'fn-melee-special',
        prompt: 'Name a special melee or superhero weapon in Fortnite',
        answers: [
          a('Lightsaber', 10), a('Kinetic Blade', 10), a('Infinity Blade', 15),
          a('Shockwave Hammer', 15), a('Chainsaw', 30), a('Nitro Fists', 30), a('Kamehameha', 30),
          a('Grapple Blade', 60), a("Wolverine's Claws", 60, ['wolverine claws']), a('Typhoon Blade', 60), a('Iron Man Combat Kit', 60, ['iron man repulsors']), a('Web-Shooters', 60),
          a("Captain America's Shield", 85, ['captain america shield']), a('TMNT Mythic', 85, ['leonardos katana', 'raphaels sai', 'donatellos staff', 'michelangelos nunchaku']), a('Chains of Hades', 85), a('Hollow Purple', 85),
          a('Sideways Scythe', 100), a('Kingsman', 100, ['kingsman umbrella']), a("Thor's Stormbreaker", 100), a("Shuri's Black Panther Claws", 100), a('Kneecapper', 100), a('Sub-Zero Kombat Kit', 100),
        ],
      },
      {
        id: 'fn-factions',
        prompt: 'Name a Fortnite storyline faction or organization',
        answers: [
          a('The Seven', 10), a('Ghost', 10), a('Shadow', 10),
          a('Imagined Order', 15, ['io']), a('The Society', 30, ['society']), a('The Underground', 30, ['underground']),
          a('The Last Reality', 60, ['last reality']), a('Peace Syndicate', 60), a('Wasteland Warriors', 60), a('River Guard', 60),
          a('E.G.O.', 85, ['ego']), a('A.L.T.E.R.', 85, ['alter']), a('Oathbound', 85), a('Olympians', 85),
          a('Fox Clan', 100), a('Chrome', 100), a('Luminaries', 100), a('Nothing', 100), a('Unseen', 100), a('Shadow Brief', 100), a('Explorer', 100),
        ],
      },
      {
        id: 'fn-youtubers-pros',
        prompt: 'Name a famous Fortnite pro player, streamer, or creator',
        answers: [
          a('Ninja', 10), a('Tfue', 10), a('Bugha', 10), a('Clix', 10), a('SypherPK', 10),
          a('Nick Eh 30', 15), a('Mongraal', 15), a('MrSavage', 15), a('Lachlan', 15), a('LazarBeam', 15), a('Typical Gamer', 15), a('Peterbot', 15),
          a('Benjyfishy', 30), a('Ali-A', 30, ['ali a']), a('Loserfruit', 30), a('TheGrefg', 30), a('Myth', 30), a('Daequan', 30), a('Hamlinz', 30), a('TimTheTatman', 30), a('CourageJD', 30), a('Pollo', 30), a('Mero', 30),
          a('Acorn', 60), a('Cooper', 60), a('Reet', 60), a('EpikWhale', 60), a('Queasy', 60), a('Veno', 60), a('Kami', 60), a('Setty', 60), a('Dakotaz', 60), a('Fresh', 60), a('Chica', 60), a('Muselk', 60), a('Nickmercs', 60), a('Symfuhny', 60),
          a('Zayt', 85), a('Saf', 85), a('Khanada', 85), a('Cold', 85), a('Ritual', 85), a('Malibuca', 85), a('ThomasHD', 85), a('Tayson', 85), a('Aqua', 85), a('Nyhrox', 85), a('SwizzY', 85), a('Muz', 85),
          a('Bizzle', 100), a('Dubs', 100), a('Megga', 100), a('Ceice', 100), a('Psalm', 100), a('Kreo', 100), a('Bucke', 100), a('Vadeal', 100), a('Noahreyli', 100), a('Jannisz', 100),
        ],
      },
      {
        id: 'fn-chapter2-pois',
        prompt: 'Name a Chapter 2 Fortnite location / POI',
        answers: [
          a('The Agency', 10, ['agency']), a('Pleasant Park', 10), a('Retail Row', 10), a('Lazy Lake', 10),
          a('Salty Springs', 15), a('The Authority', 15), a('The Shark', 15), a('The Grotto', 15), a('Misty Meadows', 15), a('Stark Industries', 15),
          a('The Rig', 30), a('The Yacht', 30), a('Slurpy Swamp', 30), a('Sweaty Sands', 30), a('Holly Hedges', 30), a('Frenzy Farm', 30), a('Craggy Cliffs', 30), a('Catty Corner', 30), a("Doom's Domain", 30),
          a('Dirty Docks', 60), a('Steamy Stacks', 60), a('Weeping Woods', 60), a('Coral Castle', 60), a('Boney Burbs', 60), a('Colossal Coliseum', 60), a('Believer Beach', 60), a('Corny Complex', 60), a('The Spire', 60),
          a('Salty Towers', 85), a('Hunter\'s Haven', 85), a('Stealthy Stronghold', 85), a('The Ruins', 85), a('The Fortilla', 85), a('Rickety Rig', 85), a('Convergence', 85),
          a('Colossal Crops', 100), a('Corny Crops', 100), a('Holly Hatchery', 100), a('Risky Reels', 100), a('Butter Barn', 100), a('Camp Cod', 100),
        ],
      },
      {
        id: 'fn-chapter3-pois',
        prompt: 'Name a Chapter 3 Fortnite location / POI',
        answers: [
          a('Tilted Towers', 10), a('Daily Bugle', 10, ['the daily bugle']), a('Greasy Grove', 10),
          a('Sanctuary', 15, ['the sanctuary']), a('Rocky Reels', 15), a('Condo Canyon', 15), a('Coney Crossroads', 15),
          a('Rave Cave', 30), a('Reality Falls', 30), a('Sleepy Sound', 30), a('Shifty Shafts', 30), a('Command Cavern', 30),
          a("Chonker's Speedway", 60, ['chonkers speedway']), a('Camp Cuddle', 60), a('Logjam Lumberyard', 60), a('The Joneses', 60), a("Herald's Sanctum", 60),
          a('Cloudy Condos', 85), a('Chrome Crossroads', 85), a('Lustrous Lagoon', 85), a('Flutter Barn', 85), a('Grim Gables', 85),
          a('Covert Cavern', 100), a('Fort Jonesy', 100), a('Shimmering Shrine', 100), a('Tainted Towers', 100), a('Synapse Station', 100),
        ],
      },
      {
        id: 'fn-foraged-fish',
        prompt: 'Name a Fortnite fish or foraged food item',
        answers: [
          a('Flopper', 10), a('Slurpfish', 10), a('Apple', 10), a('Banana', 10),
          a('Shield Fish', 15), a('Small Fry', 15), a('Mushroom', 15, ['shield mushroom']), a('Corn', 15), a('Cabbage', 15),
          a('Hop Flopper', 30), a('Thermal Fish', 30), a('Pepper', 30), a('Coconut', 30), a('Flowberry', 30), a('Slap Berry', 30),
          a('Spicy Fish', 60), a('Midas Flopper', 60), a('Vendetta Flopper', 60), a('Jellyfish', 60, ['cuddle jellyfish']), a('Klomberry', 60), a('Hop Rock', 60),
          a('Zero Point Fish', 85), a('Rift Fish', 85), a('Stink Fish', 85), a('Shadow Flopper', 85), a('Snowy Flopper', 85), a('Slurp Mushroom', 85),
          a('Mythic Goldfish', 100), a('Chili Chug Splash', 100), a('Foraged Peach', 100), a('Meat', 100), a('Guzzle Juice', 100),
        ],
      },
      {
        id: 'fn-tier100-skins',
        prompt: 'Name a Tier 100 or Secret Battle Pass Skin in Fortnite',
        answers: [
          a('Black Knight', 10), a('Omega', 10), a('Midas', 10), a('The Reaper', 10),
          a('Spider-Man', 15), a('Darth Vader', 15), a('Iron Man', 15), a('Ragnarok', 15), a('Ice King', 15),
          a('Dire', 30), a('Luxe', 30), a('Vendetta', 30), a('Ultima Knight', 30), a('Rick Sanchez', 30), a('Carnage', 30), a('Doctor Strange', 30), a('Spider-Gwen', 30),
          a('Fusion', 60), a('Eternal Knight', 60), a('Menace', 60), a('Spire Assassin', 60), a('The Ageless', 60), a('Optimus Prime', 60), a('Kado Thorne', 60), a('Valeria', 60), a('Hades', 60),
          a('Megalo Don', 85), a('Shuri', 85), a('Mizuki', 85), a('The Foundation', 85), a('Deadpool', 85), a('Wolverine', 85), a('Superman', 85), a('Doctor Doom', 85),
          a('Enforcer', 100), a('A.I.M.', 100), a('The Prisoner', 100), a('Ruin', 100), a('Singularity', 100), a('Prowler', 100), a('Indiana Jones', 100), a('Solid Snake', 100),
        ],
      },
      {
        id: 'fn-gaming-legends',
        prompt: 'Name a Gaming Legends Series skin in Fortnite',
        answers: [
          a('Kratos', 10), a('Master Chief', 10), a('Chun-Li', 10, ['chun li']), a('Lara Croft', 10),
          a('Ryu', 15), a('Travis Scott', 15), a('Doom Slayer', 15), a('Geralt of Rivia', 15, ['geralt']), a('Solid Snake', 15),
          a('Leon Kennedy', 30), a('Jill Valentine', 30), a('Chris Redfield', 30), a('Claire Redfield', 30), a('Nathan Drake', 30), a('Psycho Bandit', 30), a('Sub-Zero', 30),
          a('Aloy', 60), a('Marcus Fenix', 60), a('Kait Diaz', 60), a('Ezio Auditore', 60, ['ezio']), a('Isaac Clarke', 60), a('Ciri', 60), a('Yennefer', 60), a('Raiden', 60), a('Johnny Silverhand', 60), a('V', 60),
          a('Cammy', 85), a('Guile', 85), a('Sakura', 85), a('Blanka', 85), a('Alan Wake', 85), a('Nord Warrior', 85), a('Lethal Company Employee', 85),
          a('Chloe Frazer', 100), a('Eivor', 100), a('Scorpion', 100), a('Kitana', 100), a('Raiden MGS', 100), a('Commander Zavala', 100), a('Ikora Rey', 100), a('Exo Stranger', 100),
        ],
      },
      {
        id: 'fn-creative-maps',
        prompt: 'Name a popular Fortnite Creative / UEFN map or gamemode',
        answers: [
          a('The Pit', 10), a('Box Fights', 10, ['box pvp']), a('Zone Wars', 10), a('Red vs Blue', 10),
          a('OnlyUp', 15, ['only up']), a('1v1 Build Fights', 15, ['bhe 1v1']), a('Deathrun', 15), a('Prop Hunt', 15), a('Bed Wars', 15),
          a('Go Goated', 30), a('Murder Mystery', 30), a('Tilted Zone Wars', 30), a('Bio Zone Wars', 30, ["bio's zone wars"]), a('Crazyy Red vs Blue', 30), a('Fashion Show', 30),
          a('Piece Control', 60), a('Aim Trainer', 60), a('Edit Course', 60), a('Gun Game', 60), a('Super Red vs Blue', 60), a('Tycoon', 60), a('Hide and Seek', 60),
          a('Havoc Hotel', 85), a('Valhalla', 85), a('Lumberjack Heroes', 85), a('Color Switch', 85), a('Glass Bridge', 85),
          a('Raider464 Mechanics', 100), a('Pandvil Box Fights', 100), a('99 Bots', 100), a('Steal the Brainrot', 100), a('Cops vs Robbers', 100),
        ],
      },
      {
        id: 'fn-festival-music',
        prompt: 'Name a Fortnite Festival artist or famous Lobby Track',
        answers: [
          a('The Weeknd', 10), a('Billie Eilish', 10), a('Lady Gaga', 10), a('Metallica', 10),
          a('Snoop Dogg', 15), a('Eminem', 15), a('Travis Scott', 15), a('Marshmello', 15), a('OG Classic', 15, ['og remix']),
          a('Butter Barn Hoedown', 30, ['butter barn']), a('Coral Chorus', 30), a('Karol G', 30), a('Hatsune Miku', 30), a('Sabrina Carpenter', 30), a('Ariana Grande', 30),
          a('Juice WRLD', 60), a('Olivia Rodrigo', 60), a('Kendrick Lamar', 60), a('Imagine Dragons', 60), a('Green Day', 60), a('Blink-182', 60), a('Fall Out Boy', 60),
          a('Twist', 85), a('Billy Bounce', 85), a('Stand and Fight', 85), a('Electro-fied', 85), a('Drop In', 85), a('Linkin Park', 85), a('Nirvana', 85),
          a('Afterburner', 100), a('Festive', 100), a('Squeaky Clean', 100), a('Llama Bell', 100), a('The End', 100), a('Race to the Horizon', 100),
        ],
      },
      {
        id: 'fn-marvel-collabs',
        prompt: 'Name a Marvel, Star Wars, or Anime crossover skin in Fortnite',
        answers: [
          a('Spider-Man', 10), a('Iron Man', 10), a('Deadpool', 10), a('Wolverine', 10), a('Goku', 10),
          a('Darth Vader', 15), a('Naruto', 15), a('Gojo', 15, ['satoru gojo']), a('Thanos', 15), a('Captain America', 15), a('Thor', 15),
          a('Vegeta', 30), a('Sasuke', 30), a('Doctor Doom', 30), a('Mandalorian', 30), a('Stormtrooper', 30), a('Luke Skywalker', 30), a('Deku', 30, ['izuku midoriya']), a('Eren Yeager', 30),
          a('Spider-Man Zero', 60), a('Miles Morales', 60), a('Spider-Man 2099', 60), a('Black Panther', 60), a('Scarlet Witch', 60), a('Doctor Strange', 60), a('Venom', 60), a('Carnage', 60), a('Obi-Wan Kenobi', 60), a('Ahsoka Tano', 60), a('Yuji Itadori', 60), a('Megumi Fushiguro', 60), a('Kakashi', 60),
          a('Moon Knight', 85), a('Daredevil', 85), a('Ghost Rider', 85), a('Silver Surfer', 85), a('Gambit', 85), a('Rogue', 85), a('All Might', 85), a('Bakugo', 85), a('Levi Ackerman', 85), a('Piccolo', 85), a('Frieza', 85),
          a('Taskmaster', 100), a('Cable', 100), a('Domino', 100), a('Psylocke', 100), a('X-23', 100), a('Kylo Ren', 100), a('Boba Fett', 100), a('Fennec Shand', 100), a('Beerus', 100), a('Goku Black', 100),
        ],
      },
      {
        id: 'fn-esports-cups',
        prompt: 'Name a Fortnite competitive tournament, cup, or esports org',
        answers: [
          a('FNCS', 10, ['fortnite champion series']), a('World Cup', 10, ['fortnite world cup']), a('Cash Cup', 10),
          a('FaZe', 15, ['faze clan']), a('TSM', 15), a('NRG', 15), a('Team Liquid', 15, ['liquid']), a('Victory Cup', 15),
          a('100 Thieves', 30), a('Sentinels', 30), a('DreamHack', 30), a('Console Cup', 30), a('Solo Cash Cup', 30), a('Duo Cash Cup', 30),
          a('Karmine Corp', 60), a('Gentle Mates', 60), a('Dignitas', 60), a('Cloud9', 60), a('Falcons', 60, ['team falcons']), a('Reload Cup', 60), a('Skin Cup', 60),
          a('Vitality', 85), a('Guild', 85), a('Luminosity', 85), a('Gamers8', 85), a('Esports World Cup', 85), a('Zero Build Cup', 85),
          a('Ghost Gaming', 100), a('Kungarna', 100), a('BBG', 100), a('Become Legends', 100), a('XSET', 100), a('Wave Esports', 100),
        ],
      },
    ],
  },
  {
    id: 'roblox',
    title: 'Roblox Mode',
    subtitle: 'Experiences, Doors, Blox Fruits & Classics',
    description: 'Prove your Roblox knowledge across viral hits, Doors monsters, Blox Fruits, Adopt Me pets, and classic gear.',
    accent: '#f43f5e',
    badgeText: 'Roblox',
    prompts: [
      {
        id: 'rb-games',
        prompt: 'Name a famous Roblox game / experience',
        answers: [
          a('Adopt Me!', 10, ['adopt me']), a('Brookhaven', 10, ['brookhaven rp']), a('Blox Fruits', 10), a('Murder Mystery 2', 10, ['mm2']),
          a('Tower of Hell', 15), a('Doors', 15), a('BedWars', 15, ['roblox bedwars']), a('Dress to Impress', 15, ['dti']), a('Grow a Garden', 15), a('Dead Rails', 15),
          a('Natural Disaster Survival', 30), a('Work at a Pizza Place', 30), a('Jailbreak', 30), a('Arsenal', 30), a('Piggy', 30), a('Bee Swarm Simulator', 30), a('Pet Simulator 99', 30, ['pet sim']), a('The Strongest Battlegrounds', 30, ['tsb']), a('Blade Ball', 30), a('Evade', 30),
          a('MeepCity', 60), a('Phantom Forces', 60), a('Royale High', 60), a('Fisch', 60), a('Rivals', 60), a('Slap Battles', 60), a('Sol RNG', 60, ['sols rng']), a('Dandys World', 60, ["dandy's world"]), a('99 Nights in the Forest', 60), a('Steal a Brainrot', 60),
          a('Flee the Facility', 85), a('Welcome to Bloxburg', 85, ['bloxburg']), a('Loomian Legacy', 85), a('Flood Escape 2', 85), a('Build A Boat For Treasure', 85, ['build a boat']), a('Mad City', 85), a('Survive and Kill the Killers in Area 51', 85, ['area 51']), a('Zombie Attack', 85), a('Speed Run 4', 85),
          a('Super Bomb Survival', 100), a('Hide and Seek Extreme', 100), a('Theme Park Tycoon 2', 100), a('Entry Point', 100), a('Deepwoken', 100), a('Pressure', 100), a('Doomspire Brickbattle', 100), a('Sword Fight on the Heights', 100, ['sfoth']), a('Forsaken', 100), a('Block Tales', 100), a('Guts & Blackpowder', 100),
        ],
      },
      {
        id: 'rb-doors',
        prompt: 'Name an entity or monster in Roblox Doors',
        answers: [
          a('Rush', 10), a('Seek', 10), a('Figure', 10),
          a('Screech', 15), a('Ambush', 15), a('Eyes', 15),
          a('Dupe', 30), a('Hide', 30), a('Halt', 30), a('Jack', 30), a('Snare', 30),
          a('Timothy', 60), a('Jeff', 60), a('El Goblino', 60), a('Bob', 60), a('Guiding Light', 60), a('Curious Light', 60), a('Window', 60, ['sally']),
          a('A-60', 85, ['a60']), a('A-90', 85, ['a90']), a('A-120', 85, ['a120']), a('Shadow', 85), a('Grumble', 85), a('Giggle', 85),
          a('Glitch', 100), a('Void', 100), a('Blitz', 100), a('Lookman', 100), a('Dread', 100), a('Haste', 100), a('Vacuum', 100), a('Louie', 100), a('Queen Grumble', 100), a('Mischievous Light', 100),
        ],
      },
      {
        id: 'rb-blox-fruits',
        prompt: 'Name a Devil Fruit in Blox Fruits',
        answers: [
          a('Dough', 10), a('Kitsune', 10), a('Dragon', 10), a('Buddha', 10),
          a('Leopard', 15), a('Light', 15), a('Magma', 15), a('Venom', 15), a('Yeti', 15), a('Gas', 15),
          a('Ice', 30), a('Flame', 30), a('Portal', 30), a('T-Rex', 30, ['trex']), a('Control', 30), a('Spirit', 30), a('Rumble', 30), a('Shadow', 30),
          a('Mammoth', 60), a('Blizzard', 60), a('Sound', 60), a('Gravity', 60), a('Phoenix', 60), a('Love', 60), a('Rubber', 60), a('Ghost', 60),
          a('Quake', 85), a('Spider', 85), a('Dark', 85), a('Diamond', 85), a('Barrier', 85), a('Creation', 85), a('Eagle', 85),
          a('Chop', 100, ['blade']), a('Spin', 100), a('Smoke', 100), a('Sand', 100), a('Spike', 100), a('Falcon', 100), a('Pain', 100, ['paw']), a('Spring', 100), a('Bomb', 100), a('Rocket', 100, ['kilo']),
        ],
      },
      {
        id: 'rb-hats',
        prompt: 'Name a famous Roblox catalog hat, item, or bundle',
        answers: [
          a('Dominus', 10, ['dominus empyreus', 'dominus frigidus', 'dominus infernus', 'dominus aurelius']), a('Korblox', 10, ['korblox deathspeaker']), a('Headless', 10, ['headless horseman']),
          a('Valkyrie Helm', 15, ['valkyrie', 'violet valkyrie', 'emerald valkyrie']), a('Bacon Hair', 15, ['pal hair']), a('Sparkle Time Fedora', 15, ['fedora', 'black sparkle time fedora']), a('Stitchface', 15),
          a('Clockwork Shades', 30, ['clockwork headphones']), a('Super Super Happy Face', 30, ['sshf']), a('Workclock Headphones', 30), a('Teapot', 30), a('Shaggy', 30), a('True Blue Hair', 30),
          a('Redcliff', 60, ['red cliff']), a('Bloxxer', 60), a("Builder's Club Hard Hat", 60, ['builders club hat']), a('Noob', 60), a('Ice Crown', 60), a('Emerald Valkyrie', 60),
          a('Silverthorn Antlers', 85, ['antlers']), a('Bandit', 85), a('Black Iron Horns', 85, ['fiery horns']), a('Playful Vampire', 85), a('Prankster', 85),
          a('Wanwood Crown', 100), a('Void Star', 100), a('Darkheart', 100), a('Illumina', 100), a('Riddling Skull', 100), a('Bighead', 100), a('Visor', 100, ['roblox visor']), a('Golden Crown of OOs', 100),
        ],
      },
      {
        id: 'rb-disasters',
        prompt: 'Name a disaster or mechanic in Natural Disaster Survival',
        answers: [
          a('Tornado', 10), a('Tsunami', 10), a('Earthquake', 10), a('Volcano', 10, ['volcanic eruption']),
          a('Meteor Shower', 15, ['meteor']), a('Flash Flood', 15, ['flood']), a('Acid Rain', 15), a('Fire', 15),
          a('Blizzard', 30), a('Thunderstorm', 30, ['lightning']), a('Sandstorm', 30), a('Deadly Virus', 30, ['virus']),
          a('Avalanche', 60), a('Red Balloon', 60, ['balloon']), a('Green Apple', 60, ['apple']), a('Compass', 60),
          a('Multi-Disaster', 85, ['double disaster', 'triple disaster']), a('Weather Machine', 85), a('Stickmasterluke', 85), a('Survival Island', 85),
          a('Sky Tower', 100), a('Sunny Ranch', 100), a('Arch Park', 100), a('Glass Office', 100), a('Prison Panic', 100), a('Fort Indestructible', 100), a('Lucky Mart', 100), a('Safety Second', 100), a('Party Palace', 100), a('Coastal Quickstop', 100), a('Trailer Park', 100), a('Surf Central', 100), a('School', 100), a('Manic Mansion', 100), a('Launch Land', 100), a('Raving Raceway', 100),
        ],
      },
      {
        id: 'rb-adopt-me',
        prompt: 'Name an iconic Adopt Me! pet',
        answers: [
          a('Shadow Dragon', 10), a('Unicorn', 10), a('Bat Dragon', 10), a('Dog', 10), a('Cat', 10),
          a('Frost Dragon', 15), a('Giraffe', 15), a('Owl', 15), a('Cow', 15), a('Crow', 15), a('Parrot', 15),
          a('Evil Unicorn', 30), a('Turtle', 30), a('Kangaroo', 30), a('Strawberry Shortcake Bat Dragon', 30, ['ssbd']), a('Chocolate Chip Bat Dragon', 30, ['ccbd']), a('Arctic Reindeer', 30), a('Dragon', 30), a('Frost Fury', 30),
          a('Blue Dog', 60), a('Pink Cat', 60), a('Albino Monkey', 60), a('Flamingo', 60), a('Elephant', 60), a('Hedgehog', 60), a('Dalmatian', 60), a('Shiba Inu', 60), a('Red Panda', 60),
          a('Monkey King', 85), a('Balloon Unicorn', 85), a('Blazing Lion', 85), a('Crocodile', 85), a('Lion', 85), a('Fairy Bat Dragon', 85), a('Kitsune', 85),
          a('Diamond Butterfly', 100), a('African Wild Dog', 100), a('Pelican', 100), a('Haetae', 100), a('Giant Anteater', 100), a('Peppermint Penguin', 100), a('Snow Owl', 100),
        ],
      },
      {
        id: 'rb-gears',
        prompt: 'Name a classic Roblox Gear or sword',
        answers: [
          a('Linked Sword', 10, ['sword']), a('Speed Coil', 10), a('Gravity Coil', 10),
          a('Bloxy Cola', 15), a('Cheezburger', 15, ['cheeseburger']), a('Hyperlaser Gun', 15, ['hyperlaser']), a('Rocket Launcher', 15),
          a('Superball', 30), a('Slingshot', 30), a('Paintball Gun', 30), a('Trowel', 30), a('Timebomb', 30, ['bomb']), a('Fusion Coil', 30),
          a('Darkheart', 60), a('Illumina', 60), a('Firebrand', 60), a('Grapple Hook', 60), a('Witches Brew', 60), a('Taco', 60),
          a('Venomshank', 85), a('Ghostwalker', 85), a('Windforce', 85), a('Ice Dagger', 85), a('Flying Carpet', 85), a('Gravity Hammer', 85),
          a('Subspace Tripmine', 100), a('Ban Hammer', 100), a('Crescendo', 100), a('Periastron', 100, ['rainbow periastron omega']), a('Teddy Bloxpin', 100), a('Btools', 100), a('Luger', 100),
        ],
      },
      {
        id: 'rb-horror',
        prompt: 'Name a Roblox horror game',
        answers: [
          a('Doors', 10), a('Piggy', 10), a('Dead Rails', 10),
          a('The Mimic', 15, ['mimic']), a('Evade', 15), a('Rainbow Friends', 15), a('Dandys World', 15, ["dandy's world"]),
          a('Apeirophobia', 30), a('Flee the Facility', 30), a('3008', 30, ['scp 3008']), a('Survive the Killer', 30), a('99 Nights in the Forest', 30), a('Pressure', 30),
          a('Dead Silence', 60), a('Bear', 60, ['bear alpha']), a('Specter', 60), a('Blair', 60), a('Forsaken', 60), a('Granny', 60),
          a('Judy', 85), a('Interliminality', 85), a('Murder Mine', 85), a('The Intruder', 85), a('Daybreak', 85), a('Forgotten Memories', 85),
          a('The Rake', 100, ['rake']), a("Jim's Computer", 100, ['jims computer']), a('Residence Massacre', 100), a('Short Creepy Stories', 100), a('Cheese Escape', 100), a('Before Truth', 100), a('Silent Mansion', 100),
        ],
      },
      {
        id: 'rb-doors-items',
        prompt: 'Name an item or tool in Roblox Doors',
        answers: [
          a('Flashlight', 10), a('Key', 10, ['room key']), a('Lighter', 10),
          a('Lockpick', 15), a('Vitamins', 15), a('Crucifix', 15),
          a('Candle', 30, ['possessed candle']), a('Bandage', 30, ['bandage pack']), a('Battery', 30, ['battery pack']), a('Gold', 30),
          a('Skeleton Key', 60), a('Shakelight', 60, ['gummy flashlight']), a('NVCS-3000', 60, ['tablet']), a('Glowstick', 60),
          a('Bulklight', 85), a('Laser Pointer', 85), a('Alarm Clock', 85), a('Shears', 85),
          a('Starlight Jug', 100, ['barrel of starlight']), a('Bottle of Starlight', 100), a('Vial of Starlight', 100), a('Straplight', 100), a('Gween Soda', 100), a('Smoothie', 100, ['moonlight smoothie']), a('Bread', 100), a('Cheese', 100),
        ],
      },
      {
        id: 'rb-anime-fighting',
        prompt: 'Name a Roblox anime or fighting game',
        answers: [
          a('Blox Fruits', 10), a('The Strongest Battlegrounds', 10, ['tsb']), a('Anime Defenders', 10),
          a('King Legacy', 15), a('Shindo Life', 15), a('Anime Adventures', 15), a('Jujutsu Shenanigans', 15),
          a('Your Bizarre Adventure', 30, ['yba']), a('Grand Piece Online', 30, ['gpo']), a('Anime Vanguards', 30), a('Slap Battles', 30), a('Heroes Battlegrounds', 30),
          a('Type Soul', 60), a('Peroxide', 60), a('Blue Lock Rivals', 60), a('Jujutsu Infinite', 60), a('Anime Last Stand', 60),
          a('A Universal Time', 85, ['aut']), a('Project Slayers', 85), a('Fruit Battlegrounds', 85), a('Realm Rampage', 85), a('Sorcerer Battlegrounds', 85),
          a('Rogue Lineage', 100), a('Demonfall', 100), a('ABA', 100, ['anime battle arena']), a('Deepwoken', 100), a('Combat Warriors', 100), a('All Star Tower Defense', 100),
        ],
      },
      {
        id: 'rb-mm2',
        prompt: 'Name a weapon, role, or map in Murder Mystery 2',
        answers: [
          a('Murderer', 10), a('Sheriff', 10), a('Innocent', 10), a('Knife', 10), a('Gun', 10),
          a('Chroma', 15), a('Harvester', 15), a('Icebreaker', 15), a('Candy', 15),
          a('Factory', 30), a('Mansion', 30, ['mansion 2']), a('Luger', 30), a("Nik's Scythe", 30, ['niks scythe']), a('Icepiercer', 30), a('Traveler Gun', 30),
          a('Corrupt', 60), a('Darkbringer', 60), a('Lightbringer', 60), a('Bank 2', 60, ['bank']), a('House 2', 60, ['house']), a('Hotel', 60),
          a('Biolab', 85), a('Workplace', 85), a('Milbase', 85, ['military base']), a('Gingerscope', 85), a('Laser', 85), a('Elderwood Scythe', 85),
          a('Batwing', 100), a('Hallowscythe', 100), a("Traveler's Axe", 100), a('Ocean', 100), a('Sakura', 100), a('Blossom', 100), a('Vampire Axe', 100), a('Research Facility', 100),
        ],
      },
      {
        id: 'rb-brookhaven',
        prompt: 'Name a building or secret spot in Brookhaven RP',
        answers: [
          a('Bank', 10), a('Police Station', 10), a('Hospital', 10), a('School', 10),
          a('Fire Station', 15), a('Grocery Store', 15), a('Mall', 15), a('Hotel', 15),
          a('Agency', 30, ['agency bunker']), a('Movie Theater', 30), a('Airport', 30), a('Arcade', 30), a('Hair Salon', 30),
          a('Abandoned House', 60), a('Church', 60), a('Cemetery', 60), a('Pool', 60), a('Library', 60),
          a('Secret Room', 85), a('Underground Bunker', 85), a('Barn', 85), a('Gas Station', 85),
          a('Cleaners', 100), a('Motel', 100), a('Daycare', 100), a('Electric Power Plant', 100), a('Yacht', 100),
        ],
      },
      {
        id: 'rb-bedwars',
        prompt: 'Name a Roblox BedWars kit or item',
        answers: [
          a('Barbarian', 10), a('Yuzi', 10), a('Aery', 10), a('Sword', 10, ['emerald sword', 'diamond sword', 'iron sword']), a('Wool', 10),
          a('Builder', 15), a('Grim Reaper', 15), a('Jade', 15), a('Bow', 15), a('Blocks', 15),
          a('Telepearl', 30), a('Fireball', 30), a('Balloon', 30), a('Vulcan', 30), a('TNT', 30), a('Emerald', 30), a('Diamond', 30),
          a('Eldertree', 60), a('Baker', 60), a('Hannah', 60), a('Evelynn', 60), a('Vanessa', 60), a('Melody', 60), a('Void Regent', 60),
          a('Zephyr', 85), a('Miner', 85), a('Lassy', 85), a('Triton', 85), a('Farmer Cletus', 85, ['cletus']), a('Shielder', 85),
          a('Pyro', 100), a('Ares', 100), a('Nyoka', 100), a('Caitlyn', 100), a('Davey', 100), a('Lumen', 100), a('Nyx', 100), a('Adetunde', 100),
        ],
      },
      {
        id: 'rb-pressure',
        prompt: 'Name a monster, entity, or item in Roblox Pressure',
        answers: [
          a('Sebastian Solace', 10, ['sebastian']), a('Angler', 10), a('Pandemonium', 10), a('Eyefestation', 10),
          a('Pinkie', 15), a('Froger', 15), a('Chainsmoker', 15), a('Blitz', 15), a('Wall Dweller', 15, ['dwellers']),
          a('Painter', 30, ['p ai nter']), a('Good People', 30), a('Squiddles', 30), a('Searchlights', 30), a('Flashlight', 30), a('Flash Beacon', 30),
          a('Candlebearer', 60), a('Void-Mass', 60, ['void mass', 'puddle of void-mass']), a('Trenchbleeder', 60), a('Bouncer', 60), a('Hand-Cranked Flashlight', 60, ['crank flashlight']), a('Gummylight', 60), a('Medkit', 60), a('Code Breacher', 60),
          a('A-60', 85, ['multi monster']), a('Imaginary Friend', 85, ['not so imaginary friend']), a('Stan', 85), a('Lady Death', 85), a('Skelepede', 85), a('Lopee', 85, ['mr lopee']), a('The Educator', 85), a('DiVine', 85), a('Nav-AI', 85, ['navi']),
          a('Crooked', 100), a('Pipsqueak', 100), a('Bottomfeeder', 100), a('Styx', 100), a('Mirage', 100), a('Abstractees', 100), a('Hanger', 100), a('Necrobloxicon', 100), a('Sprint', 100, ['spr-int']), a('Blacklight', 100), a('Lantern', 100), a('Hadal Blacksite', 100), a('Urbanshade', 100),
        ],
      },
      {
        id: 'rb-legends',
        prompt: 'Name a famous Roblox player, myth, or admin legend',
        answers: [
          a('Builderman', 10), a('David Baszucki', 10), a('Flamingo', 10, ['albert']), a('KreekCraft', 10),
          a('John Doe', 15), a('Jane Doe', 15), a('1x1x1x1', 15), a('Shedletsky', 15, ['telamon']),
          a('Guest 666', 30), a('c00lkidd', 30, ['coolkidd']), a('DennisDaily', 30, ['denis']), a('Preston', 30),
          a('Stickmasterluke', 60), a('LankyBox', 60), a('TanqR', 60), a('Sketch', 60), a('RussoPlays', 60),
          a('G0Z', 85), a('Rust_010', 85, ['rust 010']), a('Chuck Lloyd', 85), a('Tubers93', 85),
          a('Noli', 100), a('Erik Cassel', 100), a('Clockwork', 100), a('Jenna', 100), a('Melon Shark', 100),
        ],
      },
      {
        id: 'rb-tycoons-sims',
        prompt: 'Name a Roblox Tycoon or Simulator game',
        answers: [
          a('Bee Swarm Simulator', 10), a('Pet Simulator 99', 10, ['pet simulator x', 'pet sim']), a('Theme Park Tycoon 2', 10),
          a('Lumber Tycoon 2', 15), a('Restaurant Tycoon 2', 15), a('Mining Simulator', 15, ['mining simulator 2']), a('Car Dealership Tycoon', 15),
          a('Anime Fighting Simulator', 30), a('Retail Tycoon 2', 30, ['retail tycoon']), a('Super Hero Tycoon', 30), a('Arm Wrestle Simulator', 30), a('Pets Go', 30),
          a('Bubble Gum Simulator', 60, ['bubble gum simulator infinity']), a('Strongman Simulator', 60), a('Clone Tycoon 2', 60), a('Speed Simulator', 60), a('Treasure Hunt Simulator', 60),
          a('Vehicle Simulator', 85), a('Saber Simulator', 85), a('Weight Lifting Simulator', 85), a('Ninja Legends', 85), a('Mall Tycoon', 85),
          a('Tropical Resort Tycoon', 100), a("Miner's Haven", 100, ['miners haven']), a('Factory Simulator', 100), a('War Tycoon', 100), a('Oil Warfare Tycoon', 100),
        ],
      },
      {
        id: 'rb-dti',
        prompt: 'Name a theme, character, or feature in Dress To Impress',
        answers: [
          a('Lana', 10), a('VIP', 10), a('Runway', 10),
          a('Brat', 15), a('Y2K', 15), a('Goth', 15), a('Coquette', 15), a('Preppy', 15),
          a('Mermaid', 30), a('Cottagecore', 30), a('Cyberpunk', 30), a('Pose 28', 30), a('Custom Makeup', 30), a('Run Faster', 30),
          a('Lina', 60), a('Agamemnon', 60), a('Trend-Setter', 60), a('Mean Girls', 60), a('Vampire', 60), a('Fairy', 60),
          a('Style Showdown', 85), a('Top Model', 85), a('Rococo', 85), a('Gyaru', 85), a('Scene', 85), a('Steampunk', 85),
          a('Glamourista', 100), a('Fashion Maven', 100), a('Aspiring Model', 100), a('Lana Lore', 100), a('Supernova', 100), a('Fashion Goddess', 100),
        ],
      },
      {
        id: 'rb-tsb',
        prompt: 'Name a character, moveset, or move in The Strongest Battlegrounds',
        answers: [
          a('Saitama', 10, ['the strongest hero']), a('Garou', 10, ['hero hunter']), a('Gojo', 10, ['sorcerer']), a('Genos', 10, ['destructive cyborg']),
          a('Sonic', 15, ['deadly ninja', 'speed o sound sonic']), a('Metal Bat', 15, ['brutal demon']), a('Atomic Samurai', 15, ['blade master']), a('Tatsumaki', 15, ['wild psychic']),
          a('Suiryu', 30, ['martial artist']), a('Child Emperor', 30, ['tech prodigy']), a('Death Counter', 30), a('Serious Punch', 30), a('Table Flip', 30), a('Omni Directional Punch', 30),
          a('KJ', 60), a('Crab', 60, ['crablante']), a('Consecutive Punches', 60), a('Normal Punch', 60), a('Shove', 60), a('Uppercut', 60), a('Flowing Water', 60), a('Lethal Whirlwind Stream', 60), a('Hunters Grasp', 60),
          a('Monster Garou', 85), a('King', 85), a('Boros', 85), a('Machine Gun Blows', 85), a('Ignition Burst', 85), a('Blitz Shot', 85), a('Jet Dive', 85), a('Flash Strike', 85), a('Whirlwind Kick', 85), a('Scatter', 85),
          a('Unlimited Flex Works', 100), a('20-20-20 Dropkick', 100), a('Five Seasons', 100), a('Stoic Bomb', 100), a('Grand Fissure', 100), a('Savage Tornado', 100), a('Homerun', 100), a('Quick Slice', 100), a('Atmos Cleave', 100), a('Pinpoint Cut', 100), a('Split Second Counter', 100),
        ],
      },
      {
        id: 'rb-piggy',
        prompt: 'Name a character, skin, or chapter map in Roblox Piggy',
        answers: [
          a('Piggy', 10, ['penny']), a('Georgie', 10), a('Mr. P', 10, ['mr p']),
          a('Willow', 15), a('Pony', 15), a('Zizzy', 15), a('House', 15), a('Father', 15), a('Mother', 15),
          a('Station', 30), a('Carnival', 30), a('Mall', 30), a('Clowny', 30), a('Foxy', 30), a('Gallery', 30), a('Forest', 30), a('School', 30), a('Hospital', 30),
          a('TIO', 60), a('Doggy', 60), a('Bunny', 60), a('Distorted Memory', 60), a('Metro', 60), a('City', 60), a('Outpost', 60), a('Plant', 60),
          a('Robby', 85), a('Torcher', 85), a('Tigre', 85), a('Refinery', 85), a('Alleys', 85), a('Store', 85), a('Sewers', 85), a('Docks', 85),
          a('Poley', 100), a('Mr. Stitchy', 100), a('Phenna', 100), a('Alfis', 100), a('Dinopiggy', 100), a('Mousy', 100), a('Parasee', 100), a('Temple', 100), a('Lab', 100),
        ],
      },
      {
        id: 'rb-jailbreak',
        prompt: 'Name a robbery, vehicle, or location in Roblox Jailbreak',
        answers: [
          a('Bank', 10), a('Jewelry Store', 10), a('Museum', 10), a('Prison', 10),
          a('Cargo Train', 15), a('Power Plant', 15), a('Camaro', 15), a('Torpedo', 15), a('Police Station', 15),
          a('Casino', 30), a('Tomb', 30), a('BlackHawk', 30, ['army heli', 'helicopter']), a('Volt Bike', 30, ['volt']), a('Donut Shop', 30), a('Gas Station', 30),
          a('Oil Rig', 60), a('Cargo Ship', 60), a('Mansion', 60), a('Roadster', 60), a('Passenger Train', 60), a('Cargo Plane', 60), a('Jet', 60),
          a('Chiron', 85, ['eclaire']), a('Concept', 85), a('Javelin', 85), a('Celsior', 85), a('Dune Buggy', 85), a('Model 3', 85),
          a('Arachnid', 100), a('Beam Hybrid', 100), a('Brulee', 100), a('Icebreaker', 100), a('Proto-08', 100), a('Beignet', 100), a('Crater City', 100),
        ],
      },
      {
        id: 'rb-bee-swarm',
        prompt: 'Name a Bee, Field, or Bear in Bee Swarm Simulator',
        answers: [
          a('Basic Bee', 10), a('Black Bear', 10), a('Sunflower Field', 10), a('Brown Bear', 10),
          a('Tabby Bee', 15), a('Mother Bear', 15), a('Vicious Bee', 15), a('Dandelion Field', 15), a('Mushroom Field', 15), a('Clover Field', 15),
          a('Gummy Bee', 30), a('Photon Bee', 30), a('Panda Bear', 30), a('Pine Tree Forest', 30), a('Rose Field', 30), a('Cactus Field', 30), a('Pumpkin Patch', 30), a('Strawberry Field', 30),
          a('Windy Bee', 60), a('Digital Bee', 60), a('Science Bear', 60), a('Pepper Patch', 60), a('Blue Flower Field', 60), a('Spider Field', 60), a('Bamboo Field', 60), a('Mountain Top Field', 60),
          a('Bear Bee', 85), a('Festive Bee', 85), a('Onnett', 85, ['onett']), a('Coconut Field', 85), a('Polar Bear', 85), a('Crimson Bee', 85), a('Cobalt Bee', 85), a('Puppy Bee', 85),
          a('Gummy Bear', 100), a('Spirit Bear', 100), a('Tadpole Bee', 100), a('Fuzzy Bee', 100), a('Stump Field', 100), a('Vector Bee', 100), a('Spicy Bee', 100), a('Buoyant Bee', 100), a('Precise Bee', 100),
        ],
      },
      {
        id: 'rb-arsenal',
        prompt: 'Name a weapon, gamemode, or map in Roblox Arsenal',
        answers: [
          a('Golden Knife', 10), a('Golden Gun', 10), a('Standard', 10),
          a('Railgun', 15), a('Concussion Mania', 15), a('Sandtown', 15), a('Shotgun', 15),
          a('Bazooka', 30), a('Gun Rotation', 30), a('Dizzy', 30), a('Beach', 30), a('Randomizer', 30), a('Kitchen Khaos', 30),
          a('Hush Puppy', 60), a('Musket', 60), a('Safehouse', 60), a('Street Corner', 60), a('Villa', 60), a('Clown Infection', 60),
          a('Barrett', 85), a('Railgun Royale', 85), a('Glacier', 85), a('Matrix', 85), a('Pistols', 85), a('Automatics', 85),
          a('Sako 85', 100), a('Bow', 100), a('Tuscan', 100), a('Boulevard', 100), a('Aircraft', 100), a('Monastery', 100), a('Knife Fight', 100),
        ],
      },
      {
        id: 'rb-blade-ball',
        prompt: 'Name an ability or sword in Roblox Blade Ball',
        answers: [
          a('Dash', 10), a('Super Jump', 10), a('Raging Deflection', 10),
          a('Invisibility', 15), a('Forcefield', 15), a('Telekinesis', 15), a('Swap', 15),
          a('Thunder Dash', 30), a('Infinity', 30), a('Freeze', 30), a('Pull', 30), a('Pulse', 30), a('Shadow Step', 30),
          a('Phantom', 60), a('Phase Bypass', 60), a('Rapture', 60), a('Blink', 60), a('Wind Cloak', 60), a('Platform', 60),
          a('Time Hole', 85), a('Quantum Arena', 85), a('Titan Blade', 85), a('Quasar', 85), a('Calibur', 85),
          a('Singularity', 100), a('Necromancer', 100), a('Absolute Confidence', 100), a('Dribble', 100), a('Dragon Spirit', 100), a('Dual Katana', 100),
        ],
      },
      {
        id: 'rb-evade',
        prompt: 'Name a Nextbot, map, or item in Roblox Evade',
        answers: [
          a('Obunga', 10), a('Cola', 10, ['bloxy cola']), a('Flashlight', 10),
          a('Sanic', 15), a('Quandale Dingle', 15), a('Desert Bus', 15), a('Grapple Hook', 15),
          a('Selene Delgado', 30), a('Nico', 30), a('Dr. Kleiner', 30), a('Backrooms', 30), a('Speed Pad', 30), a('Revive', 30),
          a('Radar', 60), a('4 Corners', 60), a('Crossroads', 60), a('Pinocchio', 60), a('Nerd', 60), a('Lantern', 60),
          a('Angry Munci', 85), a('Yoshie', 85), a('Landmine', 85), a('Teleporter', 85), a('Jungle', 85), a('Silver', 85),
          a('Ahenobarbus', 100), a('Traumacore', 100), a('Garten', 100), a('Hermes Shoes', 100), a('Stilt', 100), a('Decoy', 100), a('Nightvision Goggles', 100),
        ],
      },
      {
        id: 'rb-fisch',
        prompt: 'Name a fish, fishing rod, or island in Roblox Fisch',
        answers: [
          a('Megalodon', 10), a('Moosewood', 10), a('Trident Rod', 10),
          a('Kraken', 15), a('Depths Rod', 15, ['rod of the depths']), a('Roslit Bay', 15), a('Flimsy Rod', 15), a('Shark', 15, ['great white shark']),
          a('Ancient Isle', 30), a('Sunstone Island', 30), a('Steady Rod', 30), a('Whale Shark', 30), a('No-Life Rod', 30), a('Mythical Rod', 30),
          a("Heaven's Rod", 60, ['heavens rod']), a('Forsaken Shores', 60), a('Phantom Megalodon', 60), a('King Rod', 60), a('Aurora Rod', 60), a('Orca', 60),
          a('Desolate Deep', 85), a('Vertigo', 85), a('Isonade', 85), a('Snowcap Island', 85), a('Mushgrove Swamp', 85), a('Scylla', 85),
          a('Seraphic Rod', 100), a('Spectral Serpent', 100), a('Nessies', 100, ['nessie']), a('Terrapin Island', 100), a('The Depths', 100), a('Atlantis', 100), a('Mariana Veil', 100),
        ],
      },
      {
        id: 'rb-blox-fruits-swords',
        prompt: 'Name a Sword, Fighting Style, or Race in Blox Fruits',
        answers: [
          a('Cursed Dual Katana', 10, ['cdk']), a('True Triple Katana', 10, ['ttk']), a('Godhuman', 10), a('Human', 10),
          a('Dark Blade', 15, ['yoru']), a('Shark', 15, ['fishman']), a('Angel', 15), a('Cyborg', 15), a('Katana', 15),
          a('Superhuman', 30), a('Electric Claw', 30), a('Dragon Talon', 30), a('Mink', 30, ['rabbit']), a('Death Step', 30), a('Saber', 30),
          a('Rengoku', 60), a('Yama', 60), a('Tushita', 60), a('Ghoul', 60), a('Sharkman Karate', 60), a('Water Kung Fu', 60), a('Dark Step', 60), a('Combat', 60),
          a('Soul Cane', 85), a('Buddy Sword', 85), a('Draco', 85), a('Sanguine Art', 85), a('Dragonheart', 85), a('Spikey Trident', 85),
          a('Hallow Scythe', 100), a('Fox Lamp', 100), a('Shark Anchor', 100), a('Pole v2', 100, ['pole']), a('Canvander', 100), a('Midnight Blade', 100), a('Gravity Cane', 100),
        ],
      },
      {
        id: 'rb-royale-high',
        prompt: 'Name a realm, set, or Halo in Royale High',
        answers: [
          a('Enchantix High', 10), a('Royale High Campus', 10, ['campus 3', 'campus 4']), a('Sunset Island', 10),
          a('Trading Hub', 15), a('Divinia Park', 15), a('Shadow Empress', 15), a('Earth', 15),
          a('Darling Valentina', 30), a('Princess Starfrost', 30), a('Gothicutie', 30), a('Halloween Halo', 30), a('Winter Halo', 30),
          a("Valentine's Halo", 60, ['val halo']), a('Spring Halo', 60), a('Diamond Beach', 60), a('Cherry Blossom', 60), a('Dear Dollie', 60),
          a('Royale Rebel', 85), a('Mon Cheri', 85), a('Moonlight Goddess', 85), a('Fantasia Getaway Resort', 85), a('Opposite Attract', 85),
          a('Enchantraverse', 100), a('Solarix Halo', 100), a('Wicked Vampress', 100), a('Fantasique', 100), a('Whimsy Witch', 100), a('Steampunk', 100),
        ],
      },
      {
        id: 'rb-tower-defense',
        prompt: 'Name a Roblox Tower Defense game or iconic tower unit',
        answers: [
          a('Tower Defense Simulator', 10, ['tds']), a('Toilet Tower Defense', 10, ['ttd']), a('Anime Defenders', 10), a('Anime Vanguards', 10),
          a('All Star Tower Defense', 15, ['astd']), a('Anime Adventures', 15), a('Tower Battles', 15), a('Anime Last Stand', 15), a('SpongeBob Tower Defense', 15),
          a('Tower Heroes', 30), a('TDX', 30, ['tower defense x']), a('Five Nights TD', 30, ['fnaf tower defense']), a('Minigunner', 30), a('Accelerator', 30), a('Commander', 30), a('DJ Booth', 30), a('Farm', 30),
          a('World Defenders', 60), a('Skibi Defense', 60), a('Ultimate Tower Defense', 60), a('Anime Reborn', 60), a('Ranger', 60), a('Turret', 60), a('Engineer', 60), a('Golden Scout', 60), a('Brawler', 60), a('SpongeBob', 60),
          a('Doomspire Defense', 85), a('Tower Blitz', 85), a('Tower Defense RNG', 85), a('Anime Crossover', 85), a('Multiverse Defenders', 85), a('Skibidi Toilet Tower Defense', 85), a('Garden Tower Defense', 85), a('Gladiator', 85), a('Gatling Gun', 85), a('Jester', 85),
          a('Pixel Gun Tower Defense', 100), a('Critical Tower Defense', 100), a('Tower Galactica', 100), a('Women Tower Defense', 100), a('Paradigm', 100), a('Necromancer', 100), a('Fallen King', 100), a('Void Reaver', 100), a('Molten Boss', 100),
        ],
      },
      {
        id: 'rb-obby',
        prompt: 'Name a famous Roblox Obby or Parkour experience',
        answers: [
          a('Tower of Hell', 10, ['toh']), a('Escape Running Head', 10), a('Mega Fun Obby', 10), a('Speed Run 4', 10),
          a("Barry's Prison Run", 15, ['barrys prison run']), a('Parkour', 15), a("Obby But You're on a Bike", 15, ['obby on a bike']), a('Floor Is Lava', 15),
          a('Tower of Misery', 30), a("Juke's Towers of Hell", 30, ['jtoh']), a('Mega Easy Obby', 30), a('Glass Bridge', 30, ['impossible glass bridge']), a('Tsunami Escape', 30),
          a('Escape Evil Dentist', 60), a('Climb 1,000 Stairs', 60), a('Difficulty Chart Obby', 60), a('Chained Together', 60), a('Escape the iPhone', 60), a('Wall Hop', 60), a('Obby Royale', 60),
          a('Steep Steps', 85), a('A Dusty Trip', 85), a('Altitorture', 85), a('Flood Escape 2', 85, ['flood escape']), a('Slap Battles', 85), a('Escape McDonalds', 85),
          a('Find Everything', 100), a('Eternity', 100), a('Parkour Reborn', 100), a('Tower of Hecc', 100), a('The Impossible Obby', 100), a('Slap Tower', 100), a('Ragdoll Engine', 100),
        ],
      },
      {
        id: 'rb-history-terms',
        prompt: 'Name a Roblox currency, membership, or classic platform term',
        answers: [
          a('Robux', 10), a('Tix', 10, ['tickets']), a('Noob', 10), a('Avatar', 10),
          a('Bacon Hair', 15, ['bacon']), a('Builders Club', 15), a('Roblox Premium', 15, ['premium']), a('Studio', 15, ['roblox studio']),
          a('Guest', 30), a('Oof', 30), a('Blox', 30), a('Headless', 30), a('Korblox', 30), a('Gamepass', 30), a('Badge', 30),
          a('Turbo Builders Club', 60, ['tbc']), a('Outrageous Builders Club', 60, ['obc']), a('Egg Hunt', 60), a('UGC', 60), a('Catalog', 60, ['marketplace']), a('Group', 60), a('Spawn Point', 60),
          a('LimitedU', 85, ['limited', 'limiteds']), a('Bloxy Awards', 85), a('Developer Product', 85), a('R6', 85), a('R15', 85), a('Rthro', 85), a('DevEx', 85),
          a('DynaBlocks', 100), a('Stud', 100), a('Lua', 100, ['luau']), a('Obby', 100), a('Tycoon', 100), a('Free Models', 100), a('Bloxlink', 100), a('Voice Chat', 100),
        ],
      },
      {
        id: 'rb-bloxburg',
        prompt: 'Name a job, location, or item in Welcome to Bloxburg',
        answers: [
          a('Pizza Planet', 10, ['pizza delivery']), a('Burger', 10, ['bloxy burgers']), a('Hairdresser', 10, ['stylez hair studio']), a('Cashier', 10, ['bff supermarket']),
          a('House', 15), a('Plot', 15), a('Build Mode', 15), a('Mood', 15), a('Cash', 15), a('Blockbux', 15),
          a('Janitor', 30), a('Mechanic', 30, ['mikes motors']), a('Fisherman', 30), a('Woodcutter', 30), a('Miner', 30), a('Ice Cream Seller', 30, ['bens ice cream']), a('Riverside', 30), a('Bloxburg City Hall', 30, ['city hall']),
          a('Gym', 60), a('Nightclub', 60, ['club']), a('Beach', 60), a('Ferris Wheel', 60), a('Campground', 60), a('School', 60), a('Observatory', 60), a('Neighborhood', 60), a('Gardening', 60), a('Cooking', 60),
          a('Basements', 85), a('Multiple Floors', 85), a('Advanced Placing', 85), a('Excellent Employee', 85), a('Marvelous Mood', 85), a('Transform Plus', 85), a('Painting', 85), a('Athletic', 85), a('Music', 85),
          a('Tom', 100), a('Coeptus', 100), a('FroggyHopz', 100), a('Early Bloxburger', 100), a('Moped', 100), a('Noobus', 100), a('Roxxy', 100), a('Green Clean', 100),
        ],
      },
      {
        id: 'rb-brookhaven-items',
        prompt: 'Name a vehicle, item, or prop in Brookhaven RP',
        answers: [
          a('Car', 10, ['sports car', 'sedan']), a('Motorcycle', 10, ['dirt bike']), a('Helicopter', 10), a('Phone', 10),
          a('Keycard', 15), a('Money Bag', 15, ['bag']), a('C4', 15, ['bomb']), a('Backpack', 15), a('Flashlight', 15), a('Gun', 15, ['pistol', 'shotgun', 'sniper']),
          a('RV', 30, ['camper']), a('Police Car', 30), a('Fire Truck', 30), a('Ambulance', 30), a('Skateboard', 30), a('Scooter', 30), a('Stroller', 30), a('Umbrella', 30), a('Laptop', 30),
          a('Limo', 60, ['limousine']), a('Monster Truck', 60), a('School Bus', 60), a('Golf Cart', 60), a('ATV', 60), a('Yacht', 60), a('Jet', 60, ['private jet']), a('Hoverboard', 60), a('Taser', 60), a('Handcuffs', 60), a('Binoculars', 60),
          a('Horse', 85), a('Tractor', 85), a('Snowmobile', 85), a('Jet Ski', 85), a('Shopping Cart', 85), a('Wheelchair', 85), a('Stretcher', 85), a('Guitar', 85), a('Crystal', 85), a('Safe', 85),
          a('Sleigh', 100), a('Broomstick', 100), a('Dune Buggy', 100), a('Swat Van', 100), a('Mail Truck', 100), a('Garbage Truck', 100), a('Newspaper', 100), a('Walkie Talkie', 100),
        ],
      },
      {
        id: 'rb-doors-floors',
        prompt: 'Name a room, subfloor, or modifier in Roblox Doors',
        answers: [
          a('The Hotel', 10, ['hotel']), a('The Mines', 10, ['mines']), a('The Rooms', 10, ['rooms']), a('The Backdoor', 10, ['backdoor']),
          a('The Library', 15, ['door 50', 'library']), a('The Greenhouse', 15, ['greenhouse']), a('Jeff Shop', 15, ['jeffs shop', 'door 52']), a('The Courtyard', 15, ['courtyard']),
          a('Electrical Room', 30, ['door 100']), a('Seek Chase', 30), a('Reception', 30, ['lobby']), a('Infirmary', 30), a('Basement', 30), a('Dark Room', 30), a('Locked Room', 30),
          a('The Nest', 60, ['grumble nest', 'door 150']), a('Dam Seek', 60, ['the dam', 'door 200']), a('Minecart Chase', 60), a('Sewer', 60, ['sewers']), a('Halt Hallway', 60), a('Super Hard Mode', 60), a('Trick or Treat', 60),
          a('A-1000', 85), a('Hotel Hell', 85), a('Not Five Stars', 85), a('Stop Right There', 85), a('Bad Time', 85), a('Gone Fishing', 85), a('Room for More', 85), a('Make Haste', 85),
          a('El Goblino', 100), a('Bob', 100), a('Guiding Light', 100), a('Curious Light', 100), a('Mischievous Light', 100), a('Backdoor Lookman', 100), a('Louie', 100), a('Gloom Pile', 100),
        ],
      },
      {
        id: 'rb-blox-fruits-islands',
        prompt: 'Name an island, Sea, or boss in Blox Fruits',
        answers: [
          a('First Sea', 10), a('Second Sea', 10), a('Third Sea', 10), a('Marine Fortress', 10), a('Starter Island', 10, ['pirate starter', 'marine starter']),
          a('Jungle', 15), a('Pirate Village', 15), a('Desert', 15), a('Frozen Village', 15), a('Skylands', 15, ['sky island']), a('Cafe', 15),
          a('Prison', 30), a('Colosseum', 30), a('Magma Village', 30), a('Underwater City', 30), a('Kingdom of Rose', 30), a('Green Zone', 30), a('Graveyard', 30), a('Castle on the Sea', 30), a('Floating Turtle', 30),
          a('Mansion', 60), a('Hydra Island', 60), a('Tiki Outpost', 60), a('Port Town', 60), a('Snow Mountain', 60), a('Hot and Cold', 60), a('Cursed Ship', 60), a('Ice Castle', 60), a('Forgotten Island', 60), a('Sea of Treats', 60),
          a('Rip Indra', 85, ['rip_indra']), a('Dough King', 85), a('Cake Queen', 85), a('Leviathan', 85), a('Terror Shark', 85), a('Darkbeard', 85), a('Don Swan', 85), a('Saber Expert', 85), a('Gorilla King', 85), a('Bobby', 85),
          a('Mirage Island', 100), a('Kitsune Island', 100), a('Prehistoric Island', 100), a('Haunted Castle', 100), a('Haunted Shipwreck', 100), a('Tyrant of the Skies', 100), a('Kilo Admiral', 100), a('Stone', 100), a('Longma', 100),
        ],
      },
      {
        id: 'rb-pet-sim',
        prompt: 'Name a pet, world, or rarity in Pet Simulator 99 / Pet Sim X',
        answers: [
          a('Huge', 10, ['huge pet']), a('Titanic', 10, ['titanic pet']), a('Dog', 10), a('Cat', 10), a('Axolotl', 10),
          a('Huge Hell Rock', 15), a('Huge Happy Rock', 15), a('Dominus', 15), a('Dragon', 15), a('Agony', 15), a('Rainbow', 15), a('Golden', 15),
          a('Spawn World', 30), a('Tech World', 30), a('Void World', 30), a('Fantasy World', 30), a('Trading Plaza', 30), a('Exclusive', 30), a('Mythical', 30), a('Shiny', 30),
          a('Huge Cat', 60), a('Huge Cupcake', 60), a('Huge Pixel Cat', 60), a('Huge Balloon Cat', 60), a('Titanic Banana Cat', 60), a('Titanic Hubert', 60), a('Pegasus', 60), a('Corgi', 60), a('Gargantuan', 60),
          a('Diamond Mine', 85), a('Kawaii World', 85), a('Dog World', 85), a('Doodle World', 85), a('Pixel World', 85), a('Axolotl Ocean', 85), a('Prison World', 85), a('Hacker Portal', 85),
          a('Preston', 100), a('M-2 Prototype', 100), a('Pog Cat', 100), a('Big Maskot', 100), a('Enchant', 100), a('Booth', 100), a('Claw Machine', 100), a('Backrooms', 100),
        ],
      },
      {
        id: 'rb-forsaken',
        prompt: 'Name a Killer or Survivor in Roblox Forsaken',
        answers: [
          a('c00lkidd', 10, ['coolkidd']), a('John Doe', 10), a('1x1x1x1', 10), a('Jason', 10, ['jason voorhees']),
          a('Shedletsky', 15), a('Noob', 15), a('Guest 1337', 15), a('Elliot', 15), a('Builderman', 15),
          a('Two Time', 30), a('Chance', 30), a('007n7', 30), a('Dusekkar', 30), a('Taph', 30),
          a('Noli', 60), a('Guest 666', 60), a('Mafioso', 60), a('Bluudud', 60), a('Pr3typriincess', 60, ['prettyprincess']),
          a('Azure', 85), a('King', 85), a('Doombringer', 85), a('Jeff the Killer', 85), a('Jane Doe', 85), a('Veeronica', 85),
          a('Gasharpoon', 100), a('Vanity Jason', 100), a('Cupcakes', 100), a('Betrayed 1x1x1x1', 100), a('Brandonworks', 100), a('Yorick Resting Place', 100),
        ],
      },
      {
        id: 'rb-dead-rails',
        prompt: 'Name a class, enemy, item, or landmark in Roblox Dead Rails',
        answers: [
          a('Train', 10), a('Zombie', 10), a('Vampire', 10), a('Werewolf', 10), a('Bandage', 10),
          a('Coal', 15), a('Gold Bar', 15), a('Revolver', 15), a('Shotgun', 15), a('Rifle', 15), a('Horse', 15),
          a('Doctor', 30), a('Cowboy', 30), a('Miner', 30), a('Vampire Class', 30), a('Conductor', 30), a('Fort Constitution', 30), a('Castle', 30), a('Sterling', 30),
          a('Tesla Lab', 60, ['nikola tesla']), a('Captain Prescott', 60), a('Outlaws', 60), a('Dynamite', 60), a('Snake Oil', 60), a('Holy Water', 60), a('Crucifix', 60), a('Molotov', 60),
          a('High Roller', 85), a('Alamo', 85), a('Ironclad', 85), a('Survivalist', 85), a('Arsonist', 85), a('Musician', 85), a('Priest', 85), a('Jade Sword', 85), a('Vampire Knife', 85),
          a('Electrocutioner', 100), a('Brain in Jar', 100), a('Strange Mask', 100), a('Bounty Poster', 100), a('Stillwater Prison', 100), a('Goliath', 100), a('80km', 100, ['mexico', 'bridge']),
        ],
      },
      {
        id: 'rb-grow-a-garden',
        prompt: 'Name a plant, seed, pet, or mutation in Grow a Garden',
        answers: [
          a('Carrot', 10), a('Strawberry', 10), a('Blueberry', 10), a('Tomato', 10), a('Watermelon', 10),
          a('Pumpkin', 15), a('Apple', 15), a('Bamboo', 15), a('Coconut', 15), a('Cactus', 15), a('Mango', 15), a('Dragon Fruit', 15),
          a('Grape', 30), a('Mushroom', 30), a('Pepper', 30), a('Cacao', 30), a('Beanstalk', 30), a('Candy Blossom', 30), a('Moon Blossom', 30), a('Golden', 30), a('Rainbow', 30),
          a('Shocked', 60), a('Wet', 60), a('Frozen', 60), a('Chilled', 60), a('Celestial', 60), a('Bloodlit', 60), a('Disco', 60), a('Zombified', 60), a('Sunflower', 60), a('Ember Lily', 60),
          a('Sugar Apple', 85), a('Moon Mango', 85), a('Moon Melon', 85), a('Raccoon', 85), a('Dragonfly', 85), a('Red Fox', 85), a('Queen Bee', 85), a('Chicken Zombie', 85), a('Sprinkler', 85, ['master sprinkler', 'godly sprinkler']),
          a('Bone Blossom', 100), a('Voidtouched', 100), a('Dawnbound', 100), a('Heavenly', 100), a('Kitsune', 100), a('Mimic Octopus', 100), a('T-Rex', 100), a('Sam', 100),
        ],
      },
      {
        id: 'rb-rivals',
        prompt: 'Name a weapon, utility, or map in Roblox RIVALS',
        answers: [
          a('Assault Rifle', 10, ['ar']), a('Sniper', 10), a('Shotgun', 10), a('Katana', 10), a('Revolver', 10),
          a('Bow', 15), a('Scythe', 15), a('Burst Rifle', 15), a('Uzi', 15), a('Handgun', 15), a('Medkit', 15), a('Grenade', 15),
          a('Paintball Gun', 30), a('Minigun', 30), a('Flamethrower', 30), a('Grenade Launcher', 30), a('RPG', 30), a('Crossbow', 30), a('Arena', 30), a('Docks', 30), a('Construction', 30),
          a('Exogun', 60), a('Slingshot', 60), a('Energy Rifle', 60), a('Energy Pistols', 60), a('Riot Shield', 60), a('Fists', 60), a('Molotov', 60), a('Freeze Ray', 60), a('Smoke Grenade', 60), a('Flashbang', 60), a('Splash', 60),
          a('Trowel', 85), a('Battle Axe', 85), a('Chainsaw', 85), a('Daggers', 85), a('Shorty', 85), a('Flare Gun', 85), a('Subspace Tripmine', 85), a('Jump Pad', 85), a('War Horn', 85), a('Onyx', 85),
          a('Crossroads', 100), a('Station', 100), a('Playground', 100), a('Big Arena', 100), a('Shooting Range', 100), a('Gunblade', 100), a('Knife', 100), a('Satchel', 100),
        ],
      },
      {
        id: 'rb-sols-rng',
        prompt: "Name an aura, biome, or item in Sol's RNG",
        answers: [
          a('Common', 10), a('Uncommon', 10), a('Rare', 10), a('Gargantua', 10), a('Archangel', 10),
          a('Chromatic', 15), a('Starscourge', 15), a('Matrix', 15), a('Bloodlust', 15), a('Overture', 15), a('Impeached', 15),
          a('Sovereign', 30), a('Symphony', 30), a('Abyssal Hunter', 30), a('Aegis', 30), a('Apex', 30, ['exotic apex']), a('Oblivion', 30), a('Glitched', 30), a('Heavenly Potion', 30, ['heavenly 2']),
          a('Apostolos', 60), a('Ruins', 60), a('Memory', 60), a('Oppression', 60), a('Luminosity', 60), a('Hyper-Volt', 60), a('Arcane', 60), a('Sailor', 60), a('Twilight', 60), a('Starfall', 60), a('Null', 60),
          a('Glitch Biome', 85), a('Hell Biome', 85), a('Corruption', 85), a('Sandstorm', 85), a('Rainy', 85), a('Windy', 85), a('Graveyard', 85), a('Pumpkin Moon', 85), a('Universe Potion', 85), a('Oblivion Potion', 85),
          a('Equinox', 100), a('Pixelation', 100), a('Abomination', 100), a('Jester', 100), a('Mari', 100), a('Stella', 100), a('Jake', 100), a('Lime', 100), a('Dreamspace', 100),
        ],
      },
    ],
  },
  {
    id: 'fnaf',
    title: 'FNAF & Horror Mode',
    subtitle: 'Animatronics, UCN, Poppy, Baldi & More',
    description: 'Face Freddy Fazbear and the biggest mascot horror worlds—from FNAF 1–Security Breach to Poppy Playtime, Phasmophobia, and Bendy.',
    accent: '#dc2626',
    badgeText: 'Horror',
    prompts: [
      {
        id: 'fn-animatronics-classic',
        prompt: 'Name an animatronic from FNAF 1 or FNAF 2',
        answers: [
          a('Freddy Fazbear', 10, ['freddy']), a('Bonnie', 10), a('Chica', 10), a('Foxy', 10),
          a('Golden Freddy', 15), a('The Puppet', 15, ['puppet', 'marionette']), a('Mangle', 15), a('Balloon Boy', 15, ['bb']),
          a('Toy Freddy', 30), a('Toy Bonnie', 30), a('Toy Chica', 30), a('Withered Bonnie', 30), a('Withered Foxy', 30), a('Withered Freddy', 30), a('Withered Chica', 30),
          a('Withered Golden Freddy', 60), a('Endo-01', 60, ['endo 01', 'endoskeleton']), a('Shadow Bonnie', 60, ['rwqfsfasxc']), a('Shadow Freddy', 60),
          a('JJ', 85), a('Endo-02', 85, ['endo 02']), a('Paperpals', 85, ['paper pals']),
          a('Phone Guy', 100), a('Cupcake', 100, ['carl', 'chicas cupcake']), a('Sparky the Dog', 100, ['sparky']), a('Spring Bonnie', 100),
        ],
      },
      {
        id: 'fn-animatronics-3-4-sl',
        prompt: 'Name an animatronic from FNAF 3, FNAF 4, or Sister Location',
        answers: [
          a('Springtrap', 10), a('Circus Baby', 10, ['baby']), a('Funtime Freddy', 10),
          a('Funtime Foxy', 15), a('Ballora', 15), a('Ennard', 15), a('Nightmare Fredbear', 15), a('Nightmare Freddy', 15),
          a('Nightmare', 30), a('Nightmare Foxy', 30), a('Plushtrap', 30), a('Bon-Bon', 30, ['bon bon']), a('Nightmare Bonnie', 30), a('Nightmare Chica', 30),
          a('Nightmarionne', 60), a('Phantom Freddy', 60), a('Phantom Foxy', 60), a('Phantom Chica', 60), a('Nightmare Mangle', 60), a('Fredbear', 60),
          a('Jack-O-Chica', 85, ['jack o chica']), a('Jack-O-Bonnie', 85, ['jack o bonnie']), a('Phantom Balloon Boy', 85, ['phantom bb']), a('Phantom Mangle', 85), a('Phantom Puppet', 85), a('Minireena', 85), a('Freddles', 85),
          a('Yenndo', 100), a('Lolbit', 100), a('Bidybab', 100), a('Bonnet', 100), a('Electrobab', 100), a('Nightmare Balloon Boy', 100, ['nightmare bb']),
        ],
      },
      {
        id: 'fn-security-breach',
        prompt: 'Name a character from FNAF Security Breach or Pizzeria Simulator',
        answers: [
          a('Glamrock Freddy', 10), a('Roxanne Wolf', 10, ['roxy']), a('Gregory', 10),
          a('Montgomery Gator', 15, ['monty']), a('Glamrock Chica', 15), a('Vanny', 15), a('Sun', 15, ['sundrop', 'daycare attendant', 'moon', 'moondrop', 'eclipse']),
          a('Lefty', 30), a('Helpy', 30), a('Scrap Baby', 30), a('Molten Freddy', 30), a('Burntrap', 30, ['mimic', 'the mimic']), a('DJ Music Man', 30, ['music man']),
          a('Scraptrap', 60), a('Rockstar Freddy', 60), a('Cassie', 60), a('Vanessa', 60), a('Rockstar Bonnie', 60), a('Rockstar Chica', 60), a('Rockstar Foxy', 60),
          a('Funtime Chica', 85), a('El Chip', 85), a('Happy Frog', 85), a('Mr. Hippo', 85, ['mr hippo']), a('Orville Elephant', 85), a('Security Puppet', 85), a('Candy Cadet', 85),
          a('Nedd Bear', 100), a('Pigpatch', 100), a('Shattered Roxy', 100), a('The Blob', 100, ['tangle']), a('M.X.E.S.', 100, ['mxes']), a('Glamrock Bonnie', 100), a('Map Bot', 100), a('Glamrock Endo', 100),
        ],
      },
      {
        id: 'fn-mechanics',
        prompt: 'Name a FNAF office tool, mechanic, or survival system',
        answers: [
          a('Cameras', 10, ['camera', 'monitor', 'security cameras']), a('Doors', 10, ['security doors', 'door']), a('Flashlight', 10, ['light']),
          a('Freddy Mask', 15, ['mask', 'freddy head']), a('Music Box', 15, ['global music box']), a('Power', 15, ['battery']),
          a('Vents', 30, ['vent', 'vent snare', 'ventilation']), a('Audio Lure', 30, ['audio', 'balloon boy audio']), a('Fan', 30, ['desk fan']), a('Beacon', 30),
          a('Heater', 60), a('A/C', 60, ['power ac', 'air conditioning']), a('Power Generator', 60, ['generator']), a('Controlled Shock', 60, ['shock']), a('Door Light', 60),
          a('Death Coin', 85), a('Faz-Coin', 85, ['fazcoin']), a('Motion Detector', 85), a('Silent Ventilation', 85), a('Flash Beacon', 85),
          a('Faz-Cam', 100, ['fazcam']), a('Fazzerblaster', 100, ['fazerblaster']), a('Wet Floor Sign', 100), a('Old Man Consequences', 100), a('Pirate Cove Curtain', 100), a('Jumpscare', 100),
        ],
      },
      {
        id: 'fn-indie-horror',
        prompt: 'Name an iconic indie horror game',
        answers: [
          a("Five Nights at Freddy's", 10, ['fnaf']), a('Poppy Playtime', 10), a("Baldi's Basics", 10, ['baldi']),
          a('Bendy and the Ink Machine', 15, ['bendy']), a('Granny', 15), a('Hello Neighbor', 15), a('Slender', 15, ['slenderman', 'slender the eight pages']),
          a('Little Nightmares', 30, ['little nightmares 2']), a('Subnautica', 30), a('Phasmophobia', 30), a('Lethal Company', 30), a('Amanda the Adventurer', 30), a('Garten of Banban', 30),
          a('Outlast', 60), a('Doki Doki Literature Club', 60, ['ddlc']), a('Tattletail', 60), a('Doors', 60), a('REPO', 60, ['r e p o']), a('Miside', 60),
          a('Omori', 85), a('Buckshot Roulette', 85), a('Content Warning', 85), a("Spooky's Jump Scare Mansion", 85, ['spookys']), a('Dark Deception', 85), a('Choo-Choo Charles', 85),
          a('Signalis', 100), a('Faith: The Unholy Trinity', 100, ['faith']), a('Iron Lung', 100), a('Mouthwashing', 100), a('Inscryption', 100), a('Cry of Fear', 100), a('Fear & Hunger', 100), a('Slay the Princess', 100),
        ],
      },
      {
        id: 'fn-poppy-bendy-baldi',
        prompt: "Name a character from Poppy Playtime, Baldi's Basics, or Bendy",
        answers: [
          a('Huggy Wuggy', 10, ['huggy']), a('Baldi', 10), a('Bendy', 10, ['ink demon', 'the ink demon']),
          a('Mommy Long Legs', 15), a('CatNap', 15), a('Kissy Missy', 15), a('Poppy', 15),
          a('Playtime', 30), a('Principal of the Thing', 30, ['principal']), a('Boris', 30, ['boris the wolf']), a('Alice Angel', 30), a('DogDay', 30), a('Boxy Boo', 30),
          a('Gotta Sweep', 60), a('Bully', 60, ['its a bully']), a('Sammy Lawrence', 60), a('The Prototype', 60, ['experiment 1006', '1006']), a('Joey Drew', 60),
          a('Miss Delight', 85), a('Arts and Crafters', 85), a('1st Prize', 85, ['first prize']), a('Projectionist', 85), a('Bunzo Bunny', 85), a('Audrey', 85),
          a('Doey the Doughman', 100, ['doey']), a('Yarnaby', 100), a('The Doctor', 100, ['harley sawyer']), a('Mrs. Pomp', 100), a('Cloudy Copter', 100), a('Bertrum Piedmont', 100), a('Pianosaurus', 100),
        ],
      },
      {
        id: 'fn-lore',
        prompt: 'Name a FNAF human character, location, or lore term',
        answers: [
          a('William Afton', 10, ['purple guy', 'afton', 'springtrap']), a("Freddy Fazbear's Pizza", 10, ['pizzeria', 'freddys']),
          a('Michael Afton', 15, ['mike schmidt', 'michael']), a('Bite of 87', 15, ['the bite of 87']), a('Crying Child', 15, ['evan afton', 'cc']),
          a('Henry Emily', 30, ['henry']), a('Elizabeth Afton', 30, ['elizabeth']), a('Charlotte Emily', 30, ['charlie', 'charlie emily']), a('Bite of 83', 30), a('Phone Guy', 30, ['ralph']), a('Gregory', 30),
          a('Remnant', 60), a('Fazbear Entertainment', 60), a('Afton Robotics', 60), a("Fredbear's Family Diner", 60, ['fredbears']), a('Springlock Suit', 60, ['springlocks']), a('Missing Children Incident', 60, ['mci']),
          a("Fazbear's Fright", 85), a("Circus Baby's Entertainment", 85), a('Mega Pizzaplex', 85, ['pizzaplex']), a('Agony', 85), a('Cassie', 85), a('Abby', 85),
          a('Jeremy Fitzgerald', 100), a('Fritz Smith', 100), a('Vanessa', 100), a('Edwin Murray', 100), a('Fazgoo', 100), a('Cassidy', 100), a('Mrs. Afton', 100),
        ],
      },
      {
        id: 'fn-phasmo',
        prompt: 'Name a Phasmophobia ghost type or evidence item',
        answers: [
          a('Spirit', 10), a('Demon', 10), a('EMF Level 5', 10, ['emf', 'emf 5', 'emf reader']),
          a('Phantom', 15), a('Poltergeist', 15), a('Spirit Box', 15), a('Freezing Temperatures', 15, ['freezing', 'thermometer']),
          a('Banshee', 30), a('Jinn', 30), a('Ghost Writing', 30, ['ghost writing book']), a('Ghost Orb', 30, ['orb', 'orbs']), a('Ultraviolet', 30, ['uv', 'fingerprints', 'uv light']), a('Mare', 30),
          a('Revenant', 60), a('Yurei', 60), a('Oni', 60), a('D.O.T.S. Projector', 60, ['dots']), a('Mimic', 60, ['the mimic']), a('Wraith', 60), a('Shade', 60),
          a('Hantu', 85), a('Goryo', 85), a('Myling', 85), a('Obake', 85), a('Raiju', 85), a('Yokai', 85),
          a('Deogen', 100), a('Thaye', 100), a('Moroi', 100), a('Onryo', 100), a('The Twins', 100, ['twins']),
        ],
      },
      {
        id: 'fn-lethal-company',
        prompt: 'Name a monster, moon, or item in Lethal Company',
        answers: [
          a('Bracken', 10), a('Eyeless Dog', 10), a('Coil-Head', 10, ['coilhead']),
          a('Jester', 15), a('Thumper', 15), a('Hoarding Bug', 15, ['loot bug']), a('Flashlight', 15, ['pro flashlight']),
          a('Forest Keeper', 30, ['giant']), a('Snare Flea', 30), a('Experimentation', 30), a('Titan', 30), a('Shovel', 30), a('Walkie-Talkie', 30),
          a('Nutcracker', 60), a('Masked', 60), a('Zap Gun', 60), a('Rend', 60), a('Assurance', 60), a('Vow', 60), a('March', 60), a('Jetpack', 60),
          a('Bunker Spider', 85), a('Spore Lizard', 85), a('Baboon Hawk', 85), a('Dine', 85), a('Artifice', 85), a('Offense', 85), a('Adamance', 85),
          a('Old Bird', 100), a('Butler', 100), a('Maneater', 100), a('Embrion', 100), a('TZP-Inhalant', 100, ['tzp']), a('Earth Leviathan', 100), a('Hydrogere', 100, ['slime']),
        ],
      },
      {
        id: 'fn-subnautica',
        prompt: 'Name a creature, leviathan, or biome in Subnautica',
        answers: [
          a('Reaper Leviathan', 10, ['reaper']), a('Ghost Leviathan', 10), a('Safe Shallows', 10),
          a('Sea Dragon Leviathan', 15, ['sea dragon']), a('Peeper', 15), a('Stalker', 15),
          a('Sea Emperor', 30), a('Crashfish', 30), a('Kelp Forest', 30), a('Lost River', 30), a('Reefback Leviathan', 30, ['reefback']), a('Sand Shark', 30),
          a('Crabsquid', 60), a('Warper', 60), a('Blood Kelp Zone', 60), a('Mushroom Forest', 60), a('Grassy Plateaus', 60), a('Aurora', 60),
          a('Mesmer', 85), a('Cuddlefish', 85), a('Lava Zone', 85, ['inactive lava zone', 'active lava zone']), a('Grand Reef', 85), a('Dunes', 85),
          a('Sea Treader', 100), a('Shadow Leviathan', 100), a('Chelicerate', 100), a('Crag Field', 100), a('Void', 100, ['dead zone']), a('Hoverfish', 100), a('Gargantuan Leviathan', 100),
        ],
      },
      {
        id: 'fn-backrooms',
        prompt: 'Name a Backrooms level or entity',
        answers: [
          a('Level 0', 10, ['the lobby']), a('Bacteria', 10), a('Smiler', 10),
          a('Level Fun', 15), a('Partygoers', 15, ['partygoer']), a('Skin-Stealer', 15, ['skin stealer']),
          a('Level 1', 30), a('Level 2', 30), a('Poolrooms', 30, ['level 37']), a('Level 3', 30), a('Level 4', 30),
          a('Hound', 60), a('Duller', 60), a('Deathmoth', 60), a('Level !', 60, ['level run', 'run for your life']), a('Almond Water', 60),
          a('Wretch', 85), a('Faceling', 85), a('Kitty', 85, ['level 974']), a('Level 94', 85), a('Level 11', 85),
          a('Bone Thief', 100), a('Clump', 100), a('Partypooper', 100), a('Level 998', 100), a('Shady Grey', 100), a('The Broken', 100),
        ],
      },
      {
        id: 'fn-granny',
        prompt: 'Name an item, character, or trap in Granny',
        answers: [
          a('Granny', 10), a('Slendrina', 10), a('Master Key', 10),
          a('Shotgun', 15), a('Teddy', 15, ['teddy bear']), a('Padlock Key', 15), a('Grandpa', 15),
          a('Bear Trap', 30), a('Crowbar', 30), a('Hammer', 30), a('Car', 30, ['car key', 'car battery']), a('Weapon Key', 30),
          a('Crossbow', 60), a('Tranquilizer Dart', 60), a('Freeze Trap', 60), a('Safe Key', 60), a('Playhouse Key', 60), a('Cutting Pliers', 60, ['pliers']),
          a('Spider Mom', 85, ['spider']), a('Melon', 85, ['watermelon']), a('Slendrina Mom', 85), a('Crow', 85),
          a('Spark Plug', 100), a('Meat', 100), a('Pepper Spray', 100), a('Wrench', 100), a('Cogwheel', 100), a('Stun Gun', 100),
        ],
      },
      {
        id: 'fn-pizzaplex',
        prompt: 'Name an area or attraction inside the Mega Pizzaplex (Security Breach)',
        answers: [
          a('Daycare', 10, ['superstar daycare']), a('Atrium', 10), a('Roxy Raceway', 10), a('Monty Golf', 10, ["monty's gator golf", 'gator golf']),
          a('Fazer Blast', 15), a('Bonnie Bowl', 15), a('Rockstar Row', 15), a('Main Stage', 15),
          a('Mazercise', 30), a('Kids Cove', 30), a('West Arcade', 30, ['fazcade']), a('Parts and Service', 30), a("El Chip's", 30, ['el chips']),
          a('Kitchen', 60), a('Saloon', 60, ['roxys salon', 'glamrock beauty salon']), a('Trash Compactor', 60), a('Utility Tunnels', 60), a('Pizza Place', 60), a('Fazpad', 60), a('Prize Counter', 60),
          a('Rehearsal Space', 85), a('Pizzaplex Sinkhole', 85, ['sinkhole']), a('Daycare Theater', 85), a('Glamrock Theater', 85), a('Endo Warehouse', 85), a('Subway', 85),
          a('Server Room', 100), a('Loading Dock', 100), a('Sewer', 100, ['sewers']), a('East Arcade', 100), a('Laundry Room', 100), a('First Aid', 100), a('Lost and Found', 100), a('Vanny Hideout', 100),
        ],
      },
      {
        id: 'fn-classic-horror',
        prompt: 'Name a classic survival horror franchise (Resident Evil, Silent Hill, etc.)',
        answers: [
          a('Resident Evil', 10), a('Silent Hill', 10), a('Outlast', 10),
          a('Dead Space', 15), a('Until Dawn', 15), a('Amnesia', 15), a('The Last of Us', 15),
          a('Alien: Isolation', 30, ['alien isolation']), a('The Evil Within', 30), a('Dead by Daylight', 30, ['dbd']), a('Left 4 Dead', 30), a('Dying Light', 30),
          a('Alan Wake', 60), a('Fatal Frame', 60), a('Layers of Fear', 60), a('BioShock', 60), a('Little Nightmares', 60),
          a('Soma', 85), a('Clock Tower', 85), a('Visage', 85), a('Fear', 85, ['f e a r']), a('Dino Crisis', 85),
          a('Rule of Rose', 100), a('Haunting Ground', 100), a('Signalis', 100), a('Darkwood', 100), a('Alone in the Dark', 100), a('Eternal Darkness', 100),
        ],
      },
      {
        id: 'fn-creepypasta',
        prompt: 'Name a classic internet horror or creepypasta icon',
        answers: [
          a('Slender Man', 10, ['slenderman']), a('Jeff the Killer', 10), a('Herobrine', 10),
          a('Siren Head', 15), a('Sonic.exe', 15, ['sonic exe']), a('Ben Drowned', 15), a('SCP-096', 15, ['scp 096', 'shy guy']),
          a('Smile Dog', 30), a('Cartoon Cat', 30), a('The Rake', 30), a('SCP-173', 30, ['scp 173']), a('Momo', 30),
          a('Eyeless Jack', 60), a('Laughing Jack', 60), a('Ticci-Toby', 60, ['ticci toby']), a('Entity 303', 60), a('Red Mist', 60, ['squidwards suicide']),
          a('The Russian Sleep Experiment', 85, ['russian sleep experiment']), a('Jane the Killer', 85), a('SCP-049', 85, ['plague doctor']), a('SCP-682', 85),
          a('Candle Cove', 100), a('Zalgo', 100), a('Lavender Town', 100), a('NES Godzilla', 100, ['red']), a('Polybius', 100),
        ],
      },
      {
        id: 'fn-little-nightmares',
        prompt: 'Name a character, monster, or location from Little Nightmares',
        answers: [
          a('Six', 10), a('Mono', 10), a('Thin Man', 10, ['the thin man']), a('The Maw', 10, ['maw']),
          a('The Janitor', 15, ['roger', 'janitor']), a('The Lady', 15, ['lady']), a('The Teacher', 15, ['teacher']), a('The Hunter', 15, ['hunter']),
          a('The Twin Chefs', 30, ['chefs', 'twin chefs']), a('Nomes', 30, ['nome']), a('The Doctor', 30, ['doctor']), a('The Guests', 30, ['guests']), a('Pale City', 30),
          a('The Bullies', 60, ['bullies']), a('The Viewers', 60, ['viewers']), a('The Patients', 60, ['patients']), a('Monster Six', 60), a('Signal Tower', 60), a('Hospital', 60), a('School', 60),
          a('The Granny', 85, ['granny']), a('The Pretender', 85, ['pretender']), a('Runaway Kid', 85), a('Low', 85), a('Alone', 85), a('Leeches', 85), a('Shoe Monster', 85), a('Monster Baby', 85),
          a('Shadow Six', 100), a('The Ferryman', 100), a('Candy Factory', 100), a('The Supervisor', 100, ['supervisor']), a('The Kin', 100), a('The Nest', 100), a('The Craftsman', 100), a('Shadow Kids', 100),
        ],
      },
      {
        id: 'fn-ucn',
        prompt: 'Name an animatronic from Ultimate Custom Night (UCN)',
        answers: [
          a('Fredbear', 10), a('Dee Dee', 10, ['dd']), a('Old Man Consequences', 10), a('Freddy Fazbear', 10, ['freddy']), a('Golden Freddy', 10),
          a('Nightmarionne', 15), a('Music Man', 15), a('Lefty', 15), a('Rockstar Freddy', 15), a('Springtrap', 15), a('Puppet', 15),
          a('El Chip', 30), a('Funtime Chica', 30), a('Molten Freddy', 30), a('Scrap Baby', 30), a('Helpy', 30), a('Circus Baby', 30),
          a('Trash and the Gang', 60), a('Mr. Hippo', 60), a('Orville Elephant', 60), a('Neddbear', 60, ['nedd bear']), a('Toy Freddy', 60), a('Mangle', 60),
          a('Pigpatch', 85), a('Happy Frog', 85), a('Rockstar Foxy', 85), a('Xor', 85), a('Withered Bonnie', 85), a('Withered Chica', 85),
          a('Phone Dude', 100), a('Jack-O-Chica', 100), a('Bucket Bob', 100), a('Mr. Can-Do', 100), a('Number One Crate', 100), a('Scraptrap', 100, ['william afton']),
        ],
      },
      {
        id: 'fn-books',
        prompt: 'Name a FNAF book character or story (Silver Eyes, Fazbear Frights, Tales)',
        answers: [
          a('Charlie Emily', 10, ['charlie']), a('Into the Pit', 10), a('Fetch', 10),
          a('The Silver Eyes', 15), a('Stitchwraith', 15), a('Eleanor', 15), a('The Twisted Ones', 15),
          a('Mimic', 30, ['the mimic']), a('Count the Ways', 30), a('Lonely Freddy', 30), a('Oswald', 30), a('The Fourth Closet', 30),
          a('John', 60), a('Carlton', 60), a('To Be Beautiful', 60), a('1:35 AM', 60), a('Springtrap', 60), a('William Afton', 60, ['dave miller']),
          a('Andrew', 85), a('Jake', 85), a('Out of Stock', 85), a('Step Closer', 85), a('Jessica', 85),
          a('Bunny Call', 100), a('In the Flesh', 100), a("Lally's Game", 100), a('Blackbird', 100), a('Room for One More', 100), a('Tiger Rock', 100),
        ],
      },
      {
        id: 'fn-poppy',
        prompt: 'Name a toy or character from Poppy Playtime',
        answers: [
          a('Huggy Wuggy', 10, ['huggy']), a('Mommy Long Legs', 10), a('CatNap', 10),
          a('Kissy Missy', 15), a('Poppy', 15), a('Boxy Boo', 15), a('DogDay', 15),
          a('Bunzo Bunny', 30), a('PJ Pug-a-Pillar', 30, ['pj pug a pillar']), a('Miss Delight', 30), a('Smiling Critters', 30),
          a('The Prototype', 60, ['experiment 1006', '1006']), a('Elliot Ludwig', 60), a('Candy Cat', 60), a('Pickypiggy', 60), a('KickinChicken', 60),
          a('Boogie Bot', 85), a('Bron', 85), a('Bobby BearHug', 85), a('CraftyCorn', 85), a('Bubba Bubbaphant', 85), a('Hoppy Hopscotch', 85),
          a('Doey the Doughman', 100, ['doey']), a('Yarnaby', 100), a('The Doctor', 100, ['harley sawyer']), a('Pianosaurus', 100), a('Baba Chops', 100), a('CatBee', 100),
        ],
      },
      {
        id: 'fn-banban',
        prompt: 'Name a character or monster from Garten of Banban',
        answers: [
          a('Banban', 10), a('Jumbo Josh', 10), a('Opila Bird', 10), a('Banbaleena', 10),
          a('Stinger Flynn', 15), a('Captain Fiddles', 15), a('Nabnab', 15), a('Sheriff Toadster', 15),
          a('Slow Seline', 30), a('Bittergiggle', 30), a('Queen Bouncelia', 30), a('Tamataki & Chamataki', 30, ['tamataki', 'chamataki']),
          a('Sir Dadadoo', 60), a('Syringeon', 60), a('Zolphius', 60), a('Mr. Kabob Man', 60), a('Opila Chicks', 60), a('Tarta Bird', 60),
          a('Nabnaleena', 85), a('Kittysaurus', 85), a('Flumbo', 85), a('The Nanny', 85, ['nanny']), a('Huggy', 85), a('Naughty Ones', 85),
          a('Ramamba', 100), a('Varzah', 100), a('Brushista', 100), a('Truetooth', 100), a('Miss Mimicker', 100), a('Little Beak', 100),
        ],
      },
      {
        id: 'fn-bendy',
        prompt: 'Name a character from Bendy and the Ink Machine / Dark Revival',
        answers: [
          a('Bendy', 10, ['ink demon', 'the ink demon']), a('Alice Angel', 10), a('Boris the Wolf', 10, ['boris']),
          a('Sammy Lawrence', 15), a('Joey Drew', 15), a('Henry Stein', 15),
          a('Projectionist', 30, ['norman polk']), a('Searcher', 30), a('Audrey', 30),
          a('Allison Angel', 60), a('Tom', 60), a('Bertrum Piedmont', 60), a('Susie Campbell', 60),
          a('Wilson', 85), a('Keeper', 85), a('Lord Amok', 85), a('Brute Boris', 85),
          a('Butcher Gang', 100), a('Piper', 100), a('Fisher', 100), a('Striker', 100), a('Swollen Searcher', 100),
        ],
      },
      {
        id: 'fn-baldi',
        prompt: "Name a character or item from Baldi's Basics",
        answers: [
          a('Baldi', 10), a('Playtime', 10), a('Principal of the Thing', 10, ['principal']), a('Notebook', 10, ['notebooks']),
          a('Gotta Sweep', 15), a("It's a Bully", 15, ['bully']), a('BSODA', 15), a('Ruler', 15),
          a('1st Prize', 30, ['first prize']), a('Arts and Crafters', 30), a('Quarter', 30), a('Yellow Door Lock', 30),
          a('Safety Scissors', 60, ['scissors']), a('Zesty Bar', 60), a('Faculty Nametag', 60), a('Big Ol Boots', 60),
          a('Filename2', 85, ['null']), a('Beans', 85), a('Mrs. Pomp', 85), a('Portal Poster', 85),
          a('Chalkles', 100), a('Cloudy Copter', 100), a('Test', 100, ['the test']), a('Johnny', 100), a('Dr. Reflex', 100), a('Grappling Hook', 100),
        ],
      },
      {
        id: 'fn-hello-neighbor',
        prompt: 'Name a character or item from Hello Neighbor',
        answers: [
          a('The Neighbor', 10, ['mr peterson', 'theodore peterson', 'neighbor']), a('Nicky Roth', 10), a('Crowbar', 10),
          a('Keycard', 15), a('Red Key', 15), a('Bear Trap', 15), a('Shovel', 15),
          a('Shadow Man', 30, ['the thing']), a('Magnet Gun', 30), a('Wrench', 30), a('Glue', 30),
          a('The Guest', 60), a('Aaron Peterson', 60), a('Mya Peterson', 60), a('Flashlight', 60),
          a('Binoculars', 85), a('Umbrella', 85), a('Rifle', 85), a('Gramophone', 85),
          a('Quentin', 100), a('Beatrix', 100), a('Raven Brooks', 100), a('Golden Apple', 100), a('Missing Posters', 100),
        ],
      },
      {
        id: 'fn-dandy',
        prompt: "Name a Toon or Twisted from Dandy's World",
        answers: [
          a('Dandy', 10), a('Pebble', 10), a('Astro', 10),
          a('Shelly', 15), a('Vee', 15), a('Sprout', 15), a('Boxten', 15),
          a('Poppy', 30), a('Shrimpo', 30), a('Goob', 30), a('Scraps', 30),
          a('Glisten', 60), a('Rodger', 60), a('Toodles', 60), a('Brightney', 60),
          a('Finn', 85), a('Cosmo', 85), a('Flutter', 85), a('Teagan', 85),
          a('Razzle & Dazzle', 100), a('Gigi', 100), a('Connie', 100), a('Looey', 100), a('Rudie', 100), a('Bobette', 100), a('Coal', 100), a('Ginger', 100),
        ],
      },
      {
        id: 'fn-dbd',
        prompt: 'Name a Killer in Dead by Daylight',
        answers: [
          a('The Trapper', 10, ['trapper']), a('Ghost Face', 10, ['ghostface']), a('Springtrap', 10),
          a('Michael Myers', 15, ['the shape', 'shape']), a('The Huntress', 15, ['huntress']), a('The Nurse', 15, ['nurse']), a('Chucky', 15, ['the good guy']),
          a('The Wraith', 30, ['wraith']), a('The Hillbilly', 30, ['hillbilly']), a('The Doctor', 30, ['doctor']), a('Leatherface', 30, ['cannibal']), a('Freddy Krueger', 30, ['nightmare']), a('Pig', 30, ['amanda young']),
          a('Pyramid Head', 60, ['executioner']), a('The Blight', 60, ['blight']), a('The Legion', 60, ['legion']), a('Demogorgon', 60), a('Nemesis', 60), a('Wesker', 60, ['mastermind']),
          a('The Oni', 85, ['oni']), a('The Spirit', 85, ['spirit']), a('The Dredge', 85, ['dredge']), a('Vecna', 85, ['lich']), a('Xenomorph', 85), a('Dracula', 85),
          a('The Unknown', 100, ['unknown']), a('The Singularity', 100), a('The Twins', 100), a('The Artist', 100), a('Sadako', 100, ['onryo']), a('Houndmaster', 100),
        ],
      },
      {
        id: 'fn-mascot-indie',
        prompt: 'Name a creepy indie horror monster or villain',
        answers: [
          a('Slender Man', 10, ['slenderman']), a('Huggy Wuggy', 10), a('Freddy Fazbear', 10),
          a('Bendy', 15), a('Baldi', 15), a('Granny', 15), a('CatNap', 15),
          a('Mama Tattletail', 30, ['tattletail']), a('Amanda the Adventurer', 30, ['amanda']), a('Ao Oni', 30), a('Jumbo Josh', 30),
          a('Choo-Choo Charles', 60, ['charles']), a('Indigo Park Rambley', 60, ['rambley']), a('Spooky', 60), a('Seek', 60),
          a('Curly', 85, ['mouthwashing']), a('Jimmy', 85), a('The Visitor', 85), a('Monika', 85),
          a('Specimen 11', 100), a('Malak', 100), a('Mr. Hopp', 100), a('Bon', 100, ['walten files']), a('The Mimic', 100),
        ],
      },
      {
        id: 'fn-fangames',
        prompt: 'Name a famous FNAF fan-game',
        answers: [
          a("Five Nights at Candy's", 10, ['fnac', 'five nights at candys']), a('The Joy of Creation', 10, ['tjoc']), a("One Night at Flumpty's", 10, ['onaf', 'flumptys']),
          a('POPGOES', 15), a("Dayshift at Freddy's", 15, ['dsaf']),
          a("Five Nights at Wario's", 30, ['fnaw']), a('Jolly', 30), a('Dormitabis', 30), a('Tealerland', 30),
          a('FNAF Plus', 60), a("Those Nights at Rachel's", 60, ['tnar']), a('Final Nights', 60), a('FNAF World', 60),
          a("A Shadow Over Freddy's", 85), a('Case: Animatronics', 85), a("JR's", 85, ['jrs']), a('Five Nights with Froggy', 85),
          a('The Glitched Attraction', 100), a('Post-Shift', 100), a("Graveyard Shift at Freddy's", 100), a('Oblitus Casa', 100), a('Treasure Island', 100),
        ],
      },
      {
        id: 'fn-phasmo-maps',
        prompt: 'Name a map, item, or cursed possession in Phasmophobia',
        answers: [
          a('Tanglewood Drive', 10, ['tanglewood', '6 tanglewood']), a('Ouija Board', 10), a('Tarot Cards', 10), a('EMF Reader', 10, ['emf']), a('Flashlight', 10),
          a('Willow Street', 15, ['13 willow']), a('Music Box', 15), a('Haunted Mirror', 15), a('Spirit Box', 15), a('Ghost Writing Book', 15), a('Crucifix', 15),
          a('Monkey Paw', 30), a('Voodoo Doll', 30), a('Summoning Circle', 30), a('Edgefield', 30, ['42 edgefield']), a('Thermometer', 30), a('Smudge Stick', 30, ['incense']), a('Salt', 30),
          a('Sunny Meadows', 60), a('Camp Woodwind', 60), a('Ridgeview Court', 60, ['10 ridgeview']), a('Bleasdale Farmhouse', 60, ['bleasdale']), a('UV Light', 60, ['dots projector']), a('Sanity Medication', 60), a('Photo Camera', 60),
          a('Point Hope', 85), a('Prison', 85), a('Grafton Farmhouse', 85, ['grafton']), a('Asylum', 85), a('Parabolic Microphone', 85), a('Motion Sensor', 85), a('Sound Sensor', 85),
          a('Brownstone High School', 100, ['high school']), a('Maple Lodge Campsite', 100, ['maple lodge']), a('Nell\'s Diner', 100), a('Tripod', 100), a('Head Gear', 100), a('Igniter', 100),
        ],
      },
      {
        id: 'fn-fnaf-locations',
        prompt: 'Name a restaurant, room, or location in the FNAF universe',
        answers: [
          a("Freddy Fazbear's Pizza", 10, ['freddy fazbears']), a('Mega Pizzaplex', 10, ['pizzaplex']), a("Fazbear's Fright", 10, ['fazbears fright']), a('Pirate Cove', 10),
          a("Fredbear's Family Diner", 15, ['fredbears']), a("Circus Baby's Pizza World", 15), a('Office', 15, ['security office']), a('Show Stage', 15),
          a("Circus Baby's Entertainment and Rental", 30), a("Jeff's Pizza", 30), a('Parts & Service', 30, ['parts and service']), a('Scooping Room', 30), a('Daycare', 30), a('Kitchen', 30),
          a('Safe Room', 60), a("Murray's Costume Manor", 60), a('Sister Location', 60), a('Ballora Gallery', 60), a('Funtime Auditorium', 60), a('Breaker Room', 60), a('Private Room', 60), a('Control Module', 60),
          a("JR's", 85), a("El Chip's Fiesta Buffet", 85), a('Fazbear Hills', 85), a('Afton House', 85, ['fnaf 4 house']), a('Crying Child Bedroom', 85), a('Prize Corner', 85), a('Kids Cove', 85), a('Backstage', 85),
          a('Chica\'s Party World', 100), a('Fall Fest', 100), a('Ballpit', 100), a('Dining Area', 100), a('Cam 2B', 100), a('Primary Control Module', 100), a('Elevator', 100), a('Freddy Fazbear\'s Pizza Place', 100),
        ],
      },
      {
        id: 'fn-fnaf-movie',
        prompt: 'Name a character or animatronic from the Five Nights at Freddy\'s Movie',
        answers: [
          a('Mike Schmidt', 10, ['mike']), a('William Afton', 10, ['steve raglan']), a('Freddy', 10, ['freddy fazbear']), a('Bonnie', 10),
          a('Abby', 15), a('Vanessa', 15), a('Chica', 15), a('Foxy', 15), a('Golden Freddy', 15),
          a('Cupcake', 30, ['carl', 'mr cupcake']), a('Aunt Jane', 30), a('Springtrap', 30, ['yellow rabbit']), a('Garrett', 30), a('Sparky', 30),
          a('Doug', 60), a('Max', 60), a('Jeff', 60), a('CoryxKenshin', 60, ['cab driver']), a('MatPat', 60, ['ness']), a('Carl', 60), a('Hank', 60),
          a('Ella', 85), a('Shadow Freddy', 85), a('Ghost Kid', 85, ['blonde boy']), a('Balloon Boy', 85), a('Jeremiah', 85), a('Kim', 85),
          a('Marionette', 100, ['puppet']), a('Toy Freddy', 100), a('Toy Bonnie', 100), a('Toy Chica', 100), a('Mangle', 100), a('Withered Freddy', 100), a('Dr. Lillian', 100), a('Bob', 100),
        ],
      },
      {
        id: 'fn-fnaf-songs',
        prompt: 'Name a famous FNAF fan song or music artist',
        answers: [
          a('Five Nights at Freddy\'s', 10, ['fnaf 1 song']), a('The Living Tombstone', 10, ['tlt']), a('It\'s Been So Long', 10, ['its been so long']), a('Die in a Fire', 10),
          a('I Got No Time', 15), a('Join Us for a Bite', 15), a('I Can\'t Fix You', 15), a('Survive the Night', 15), a('JT Music', 15),
          a('Just Gold', 30), a('Break My Mind', 30), a('MandoPony', 30), a('DAGames', 30), a('TryHardNinja', 30), a('CK9C', 30), a('You Can\'t Hide', 30),
          a('Balloons', 60), a('Left Behind', 60), a('Labyrinth', 60), a('Never Be Alone', 60), a('Stay Calm', 60), a('Follow Me', 60), a('Built in the 80s', 60), a('Notice Me', 60),
          a('This Comes from Inside', 85), a('Stuck Inside', 85), a('Below the Surface', 85), a('We Want Out', 85), a('Mechanical Instinct', 85), a('Count the Teeth', 85), a('CG5', 85), a('Griffinilla', 85),
          a('Showtime', 100), a('Circus of the Dead', 100), a('Daddy\'s Little Monsters', 100), a('Dream Your Dream', 100), a('Nightmare by Design', 100), a('Another Five Nights', 100), a('A Pizza the Action', 100),
        ],
      },
      {
        id: 'fn-fnaf-youtubers',
        prompt: 'Name a famous FNAF / horror YouTuber or creator',
        answers: [
          a('Markiplier', 10), a('MatPat', 10, ['game theory']), a('Dawko', 10), a('CoryxKenshin', 10),
          a('Scott Cawthon', 15), a('8-BitRyan', 15, ['8bitryan']), a('Jacksepticeye', 15), a('PewDiePie', 15), a('FusionZGamer', 15),
          a('FuhNaff', 30), a('Razzbowski', 30), a('SuperHorrorBro', 30), a('Kubz Scouts', 30), a('Thinknoodles', 30), a('CaseOh', 30),
          a('Dawkos', 60, ['astralspiff']), a('AstralSpiff', 60), a('Pastra', 60), a('ID\'s Fantasy', 60), a('RyeToast', 60), a('DJ Sterf', 60), a('Steel Wool Studios', 60, ['steel wool']),
          a('Baz', 85), a('DAGames', 85), a('TheHottest Dog', 85), a('Phisnom', 85), a('Kane Carter', 85), a('Emil Macko', 85), a('Tom', 85, ['tom game theory']),
          a('Gibi\'s Horror Homestead', 100), a('HorrorScoped', 100), a('Bonda', 100), a('Smike', 100), a('Treesicle', 100), a('Shooter25', 100),
        ],
      },
      {
        id: 'fn-scp-anomalies',
        prompt: 'Name an SCP anomaly, organization, or site',
        answers: [
          a('SCP-173', 10, ['the sculpture', 'peanut']), a('SCP-096', 10, ['shy guy', 'the shy guy']), a('SCP-049', 10, ['plague doctor']), a('SCP-682', 10, ['hard to destroy reptile']),
          a('SCP-999', 15, ['tickle monster']), a('SCP-106', 15, ['the old man', 'radical larry']), a('SCP-3008', 15, ['infinite ikea']), a('SCP-079', 15, ['old ai']),
          a('SCP-035', 30, ['possessive mask']), a('SCP-939', 30, ['with many voices']), a('SCP-1471', 30, ['malo']), a('SCP-001', 30, ['scarlet king', 'gate guardian', 'when day breaks']), a('SCP-294', 30, ['coffee machine']), a('SCP-500', 30, ['panacea']),
          a('SCP-087', 60, ['stairwell']), a('SCP-093', 60, ['red sea object']), a('SCP-914', 60, ['clockworks']), a('SCP-1762', 60, ['here be dragons']), a('SCP-2521', 60), a('SCP-3000', 60, ['anantashesha']), a('SCP-4999', 60),
          a('D-Class', 85, ['class d']), a('Mobile Task Force', 85, ['mtf', 'nine tailed fox', 'epsilon 11']), a('Chaos Insurgency', 85), a('Site-19', 85), a('Dr. Bright', 85), a('O5 Council', 85),
          a('SCP-055', 100, ['anti meme']), a('SCP-1678', 100, ['unlondon']), a('SCP-2000', 100, ['deus ex machina']), a('SCP-3999', 100), a('SCP-5000', 100, ['why']), a('Global Occult Coalition', 100, ['goc']), a('Serpent\'s Hand', 100),
        ],
      },
      {
        id: 'fn-amanda-indigo',
        prompt: 'Name a character or detail from Amanda the Adventurer or Indigo Park',
        answers: [
          a('Amanda', 10, ['amanda the adventurer', 'rebecca colton']), a('Wooly', 10), a('Rambley', 10, ['rambley the raccoon']), a('Mollie Macaw', 10, ['mollie']),
          a('Lloyd', 15, ['lloyd the lion']), a('Finley', 15, ['finley the sea serpent']), a('Salem', 15, ['salem the skunk']), a('Sam Colton', 15),
          a('Hameln', 30, ['hameln entertainment']), a('Riley Park', 30), a('Kate', 30, ['aunt kate']), a('Meatman', 30, ['the butcher']),
          a('Monster Amanda', 60, ['colton anomaly']), a('Monster Wooly', 60), a('Blabbot', 60), a('Mr. Fox', 60), a('Critter Cuff', 60), a('Jetstream Junction', 60),
          a('Oceanic Odyssey', 85), a('Mollie\'s Landing Pad', 85), a('Rook', 85), a('Ed', 85), a('Isaac Indigo', 85), a('VHS Tape', 85, ['tapes']),
          a('Joanne', 100), a('Marcus Moutman', 100), a('Opossum', 100), a('Skunk', 100), a('Barnaby', 100), a('Rambley Railroad', 100),
        ],
      },
      {
        id: 'fn-horror-movies',
        prompt: 'Name an iconic horror movie slasher or monster',
        answers: [
          a('Ghostface', 10), a('Michael Myers', 10), a('Jason Voorhees', 10, ['jason']), a('Freddy Krueger', 10),
          a('Chucky', 15), a('Pennywise', 15, ['it']), a('Leatherface', 15), a('Art the Clown', 15), a('Annabelle', 15),
          a('Jigsaw', 30, ['john kramer', 'billy the puppet']), a('M3GAN', 30, ['megan']), a('Pinhead', 30), a('The Nun', 30, ['valak']), a('Samara', 30, ['sadako', 'the ring']), a('Kayako', 30, ['the grudge']),
          a('Candyman', 60), a('Xenomorph', 60, ['alien']), a('Predator', 60), a('Vecna', 60), a('Demogorgon', 60), a('Beetlejuice', 60), a('Dracula', 60), a('Frankenstein', 60),
          a('Pearl', 85), a('Smile Entity', 85), a('Babadook', 85), a('Longlegs', 85), a('Nosferatu', 85), a('Pyramid Head', 85), a('Pumpkinhead', 85), a('Leprechaun', 85),
          a('Tall Man', 100), a('Pazuzu', 100, ['regan']), a('Buak', 100), a('Buu', 100), a('Victor Crowley', 100), a('Baghuul', 100, ['mr boogie']), a('Creeper', 100),
        ],
      },
      {
        id: 'fn-fnaf-world',
        prompt: 'Name a character, boss, or byte from FNAF World',
        answers: [
          a('Adventure Freddy', 10, ['freddy']), a('Animdude', 10, ['scott cawthon']), a('Chipper', 10, ['chippers revenge']), a('Lolbit', 10),
          a('Fredbear', 15), a('Spring Bonnie', 15), a('Endoplush', 15), a('Crying Child', 15), a('Purpleguy', 15), a('Virtua-Freddy', 15),
          a('Auto Chipper', 30), a('Bouncer', 30), a('Mad Endo', 30), a('Browboy', 30), a('Bubba', 30), a('Porkpatch', 30), a('Security', 30),
          a('Chica\'s Magic Rainbow', 60, ['rainbow']), a('Old Man Consequences', 60), a('Tangle', 60), a('Redbear', 60), a('White Rabbit', 60), a('Mendo', 60), a('DeeDee', 60),
          a('Ballboy', 85), a('Bouncepot', 85), a('Gearrat', 85), a('Chop \'N Roll', 85), a('Goldmine', 85), a('Fazbear Hills', 85), a('Dusting Fields', 85), a('Lilygear Lake', 85),
          a('Pinwheel Circus', 100), a('Blacktomb Yard', 100), a('Geist Lair', 100), a('Reaper', 100), a('UFO', 100), a('Neon Bee', 100), a('Gift Boxes', 100),
        ],
      },
      {
        id: 'fn-fnaf-ruin',
        prompt: 'Name a character, area, or item from FNAF Security Breach: RUIN',
        answers: [
          a('Cassie', 10), a('Gregory', 10), a('The Mimic', 10, ['mimic']), a('M.X.E.S.', 10, ['mxes', 'the entity']),
          a('Ruined Roxy', 15, ['roxy', 'roxanne wolf']), a('Ruined Monty', 15, ['monty']), a('Ruined Chica', 15, ['chica']), a('Eclipse', 15),
          a('Vanni Mask', 30, ['security mask']), a('Faz-Wrench', 30, ['faz wrench']), a('Roxy Talky', 30), a('Helpi', 30), a('Mini Music Man', 30),
          a('Glamrock Bonnie', 60), a('Glamrock Freddy', 60, ['prototype freddy']), a('Ruined DJ Music Man', 60), a('Tangle', 60, ['the blob']), a('Catwalks', 60), a('Scooper Room', 60),
          a('Mask Bot', 85), a('Wet Floor Bot', 85), a('Caution Bot', 85), a('Camera Station', 85), a('AR World', 85), a('Shattered Roxy', 85),
          a('Fredbear Ending', 100), a('Elevator Ending', 100), a('Brazil Ending', 100), a('Scooper Ending', 100), a('Conduit', 100), a('Monty Mystery Mix', 100),
        ],
      },
      {
        id: 'fn-content-warning-repo',
        prompt: 'Name a monster or item from Content Warning or R.E.P.O.',
        answers: [
          a('Camera', 10), a('Flashlight', 10), a('Robotic', 10, ['semibot', 'taxman']), a('Huntsman', 10),
          a('Big Slap', 15), a('Snatcho', 15), a('Flicker', 15), a('Snail', 15), a('Headman', 15), a('Apex Predator', 15, ['duck']),
          a('Robe', 30), a('Clown', 30), a('Hidden', 30), a('Banger', 30), a('Shadow Child', 30), a('Animal', 30), a('Bowtie', 30), a('Mentalist', 30),
          a('Jello', 60), a('Peeper', 60), a('Knifo', 60), a('Ear', 60), a('Mouthe', 60), a('Whisk', 60), a('Boom Mic', 60), a('Shock Stick', 60),
          a('Rugrat', 85), a('Reaper', 85), a('Chef', 85), a('Upscream', 85), a('Gnome', 85), a('Spewer', 85), a('Trudge', 85), a('Harpooner', 85),
          a('Valuable', 100), a('Old World', 100), a('Swiftbroom Academy', 100), a('Headman Manor', 100), a('McJannek Station', 100), a('SpookTube', 100), a('Hugger', 100),
        ],
      },
      {
        id: 'fn-fnaf-items',
        prompt: 'Name a classic FNAF security gadget, prop, or mechanic',
        answers: [
          a('Security Camera', 10, ['cameras', 'monitor']), a('Flashlight', 10), a('Freddy Mask', 10, ['mask']), a('Door', 10, ['doors']),
          a('Music Box', 15), a('Power', 15, ['battery']), a('Fan', 15, ['desk fan']), a('Light', 15, ['hall light']), a('Taser', 15, ['controlled shock']),
          a('Faz-Cam', 30, ['faz cam']), a('Fazerblaster', 30), a('Audio Lure', 30), a('Vent', 30, ['vents']), a('Cupcake', 30), a('Guitar', 30),
          a('Springlocks', 60, ['springlock suit']), a('Illusion Disc', 60), a('Remnant', 60), a('Agony', 60), a('Helpy', 60), a('Faz-Coin', 60, ['fazcoin']),
          a('Death Coin', 85), a('Heater', 85), a('Power Generator', 85), a('Global Music Box', 85), a('Silent Ventilation', 85), a('Faz-Watch', 85),
          a('Scooper', 100), a('Maintenance Panel', 100), a('Motion Detector', 100), a('Beacon', 100), a('Plushbaby', 100), a('Exotic Butters', 100),
        ],
      },
      {
        id: 'fn-resident-evil-sh',
        prompt: 'Name a character or monster from Resident Evil or Silent Hill',
        answers: [
          a('Leon Kennedy', 10, ['leon']), a('Chris Redfield', 10), a('Jill Valentine', 10), a('Pyramid Head', 10),
          a('Nemesis', 15), a('Albert Wesker', 15, ['wesker']), a('Ada Wong', 15), a('Claire Redfield', 15), a('Lady Dimitrescu', 15),
          a('Mr. X', 30, ['tyrant']), a('Ethan Winters', 30), a('James Sunderland', 30), a('Heather Mason', 30), a('Harry Mason', 30), a('Bubble Head Nurse', 30, ['nurse']),
          a('Ashley Graham', 60), a('Rebecca Chambers', 60), a('Barry Burton', 60), a('Jack Baker', 60), a('Licker', 60), a('Hunter', 60), a('HUNK', 60),
          a('Maria', 85), a('Angela Orosco', 85), a('Eddie Dombrowski', 85), a('Laura', 85), a('Heisenberg', 85), a('Mother Miranda', 85), a('Krauser', 85), a('Salazar', 85),
          a('William Birkin', 100), a('Alexia Ashford', 100), a('Lisa Trevor', 100), a('Alessa Gillespie', 100), a('Valtiel', 100), a('Robbie the Rabbit', 100), a('Merchant', 100),
        ],
      },
    ],
  },
  {
    id: 'gaming',
    title: 'Gaming Legends',
    subtitle: 'Smash, Mario, Pokémon, Zelda & Classics',
    description: 'Across every console era—test your depth on Smash fighters, Mario power-ups, Pokémon, Zelda, Terraria, and retro classics.',
    accent: '#f59e0b',
    badgeText: 'All Games',
    prompts: [
      {
        id: 'gm-smash',
        prompt: 'Name a Super Smash Bros. Ultimate playable fighter',
        answers: [
          a('Mario', 10), a('Link', 10), a('Pikachu', 10), a('Kirby', 10), a('Donkey Kong', 10, ['dk']),
          a('Sonic', 15), a('Steve', 15, ['minecraft steve', 'alex', 'zombie', 'enderman']), a('Samus', 15), a('Luigi', 15), a('Yoshi', 15), a('Bowser', 15), a('Peach', 15),
          a('Fox', 30), a('Sephiroth', 30), a('Sora', 30), a('Cloud', 30), a('Captain Falcon', 30, ['falcon']), a('Ganondorf', 30), a('Zelda', 30), a('Charizard', 30), a('Mewtwo', 30), a('Wario', 30), a('Falco', 30), a('Jigglypuff', 30), a('Ness', 30), a('Pac-Man', 30, ['pacman']),
          a('Marth', 60), a('Kazuya', 60), a('Joker', 60), a('Meta Knight', 60), a('Little Mac', 60), a('Daisy', 60), a('Bowser Jr.', 60, ['bowser jr']), a('Rosalina & Luma', 60, ['rosalina']), a('Diddy Kong', 60), a('King K. Rool', 60, ['k rool']), a('King Dedede', 60, ['dedede']), a('Ridley', 60), a('Zero Suit Samus', 60, ['zss']), a('Dark Samus', 60), a('Sheik', 60), a('Toon Link', 60), a('Young Link', 60), a('Roy', 60), a('Chrom', 60), a('Ike', 60), a('Lucina', 60), a('Robin', 60), a('Byleth', 60), a('Pyra & Mythra', 60, ['pyra', 'mythra', 'aegis']), a('Inkling', 60), a('Villager', 60), a('Isabelle', 60), a('Ryu', 60), a('Ken', 60), a('Mega Man', 60, ['megaman']), a('Bayonetta', 60), a('Snake', 60, ['solid snake']), a('Pokemon Trainer', 60, ['squirtle', 'ivysaur']), a('Lucario', 60), a('Greninja', 60), a('Incineroar', 60), a('Pichu', 60), a('Mii Brawler', 60, ['mii fighter']),
          a('Ice Climbers', 85), a('Mr. Game & Watch', 85, ['game and watch', 'game & watch']), a('R.O.B.', 85, ['rob']), a('Banjo & Kazooie', 85, ['banjo', 'kazooie']), a('Hero', 85), a('Shulk', 85), a('Dr. Mario', 85, ['dr mario']), a('Wolf', 85), a('Lucas', 85), a('Palutena', 85), a('Pit', 85), a('Dark Pit', 85), a('Simon', 85, ['simon belmont']), a('Terry', 85, ['terry bogard']), a('Mii Swordfighter', 85), a('Mii Gunner', 85),
          a('Duck Hunt', 100, ['duck hunt duo']), a('Wii Fit Trainer', 100), a('Piranha Plant', 100), a('Min Min', 100), a('Olimar', 100, ['alph']), a('Richter', 100, ['richter belmont']), a('Corrin', 100),
        ],
      },
      {
        id: 'gm-mario-powerups',
        prompt: 'Name a Mario power-up or transformation',
        answers: [
          a('Super Mushroom', 10, ['mushroom', 'red mushroom', 'big mushroom']), a('Fire Flower', 10), a('Super Star', 10, ['star', 'invincibility star', 'starman']),
          a('1-Up Mushroom', 15, ['1up', '1 up', 'green mushroom']), a('Super Leaf', 15, ['tanooki', 'tanooki suit', 'raccoon mario', 'racoon mario']), a('Mega Mushroom', 15), a('Ice Flower', 15),
          a('Cape Feather', 30, ['feather', 'cape mario']), a('Mini Mushroom', 30), a('Cat Bell', 30, ['super bell', 'cat mario', 'cat suit']), a('Propeller Mushroom', 30, ['propeller suit', 'propeller']), a('Blue Shell', 30, ['shell mario']), a('Penguin Suit', 30), a('Yoshi', 30),
          a('Boomerang Flower', 60, ['boomerang']), a('Elephant Fruit', 60, ['elephant mario', 'elephant']), a('Wing Cap', 60), a('Bee Mushroom', 60, ['bee mario']), a('Metal Cap', 60, ['metal mario']), a('Tanooki Leaf', 60, ['statue leaf']), a('Super Acorn', 60, ['acorn', 'flying squirrel']), a('Double Cherry', 60), a('Poison Mushroom', 60), a('Gold Flower', 60, ['gold mario']), a('Flying Star', 60, ['red star']),
          a('Frog Suit', 85), a('Hammer Suit', 85, ['hammer mario']), a('Cloud Flower', 85, ['cloud mario']), a('Vanish Cap', 85), a('Boo Mushroom', 85, ['boo mario']), a('Rainbow Star', 85), a('Lucky Bell', 85), a('Giga Bell', 85, ['giga cat mario']), a('P-Wing', 85, ['p wing']), a('Carrot', 85, ['bunny mario']), a('Cannon Box', 85),
          a('Bubble Flower', 100), a('Drill Mushroom', 100), a('Rock Mushroom', 100), a('Spring Mushroom', 100), a('P-Acorn', 100, ['p acorn']), a('Kuribo Shoe', 100, ['goomba shoe']), a('Superball Flower', 100), a('Magic Wing', 100), a('Propeller Box', 100), a('Cappy', 100),
        ],
      },
      {
        id: 'gm-pokemon-types',
        prompt: 'Name a Pokémon elemental type',
        answers: [
          a('Fire', 10), a('Water', 10), a('Grass', 10), a('Electric', 10),
          a('Psychic', 15), a('Dragon', 15), a('Dark', 15), a('Normal', 15),
          a('Ghost', 30), a('Ice', 30), a('Fighting', 30), a('Flying', 30), a('Rock', 30), a('Ground', 30),
          a('Steel', 60), a('Fairy', 60),
          a('Bug', 85), a('Poison', 85),
          a('Stellar', 100), a('Shadow', 100),
        ],
      },
      {
        id: 'gm-zelda',
        prompt: 'Name a Legend of Zelda item, weapon, rune, or song',
        answers: [
          a('Master Sword', 10), a('Hylian Shield', 10), a('Ocarina of Time', 10, ['ocarina', 'fairy ocarina']), a('Triforce', 10),
          a('Bow', 15, ['light arrows', 'fairy bow', 'hero bow']), a('Boomerang', 15, ['gale boomerang']), a('Hookshot', 15, ['clawshot', 'longshot']), a("Majora's Mask", 15, ['majoras mask']), a('Bombs', 15, ['bomb', 'remote bomb', 'bombchu']), a('Paraglider', 15),
          a("Zelda's Lullaby", 30, ['zeldas lullaby']), a('Song of Time', 30), a('Song of Storms', 30), a("Epona's Song", 30, ['eponas song']), a('Sheikah Slate', 30), a('Ultrahand', 30), a('Fuse', 30), a('Ascend', 30), a('Recall', 30), a('Deku Shield', 30), a('Heart Container', 30), a('Rupee', 30, ['rupees']),
          a('Deku Nut', 60), a('Lens of Truth', 60), a('Magnesis', 60), a('Stasis', 60), a('Cryonis', 60), a('Mipha\'s Grace', 60, ['miphas grace']), a('Revali\'s Gale', 60, ['revalis gale']), a('Urbosa\'s Fury', 60, ['urbosas fury']), a('Daruk\'s Protection', 60, ['daruks protection']), a('Slingshot', 60, ['fairy slingshot']), a('Deku Stick', 60), a('Bottles', 60, ['empty bottle', 'fairy in a bottle']), a('Sailcloth', 60), a('Wind Waker', 60),
          a('Fierce Deity Mask', 85), a('Biggoron Sword', 85), a('Bunny Hood', 85), a('Iron Boots', 85), a('Megaton Hammer', 85), a('Goron Tunic', 85), a('Zora Tunic', 85), a('Zora Mask', 85), a('Goron Mask', 85), a('Deku Mask', 85), a('Saria\'s Song', 85, ['sarias song']), a('Sun\'s Song', 85, ['suns song']), a('Minuet of Forest', 85), a('Bolero of Fire', 85), a('Serenade of Water', 85), a('Ancient Arrow', 85), a('Savage Lynel Bow', 85),
          a('Ballad of the Wind Fish', 100), a('Mirror Shield', 100), a('Spinner', 100), a('Hover Boots', 100), a('Gust Bellows', 100), a('Dominion Rod', 100), a('Sand Rod', 100), a('Fire Rod', 100), a('Ice Rod', 100), a('Beetle', 100), a('Whip', 100), a('Song of Healing', 100), a('Oath to Order', 100), a('Requiem of Spirit', 100), a('Nocturne of Shadow', 100), a('Prelude of Light', 100), a('Stone Mask', 100), a('Gibdo Mask', 100),
        ],
      },
      {
        id: 'gm-consoles',
        prompt: 'Name a video game console or handheld',
        answers: [
          a('PlayStation 5', 10, ['ps5', 'playstation']), a('Nintendo Switch', 10, ['switch', 'switch oled', 'switch lite']), a('Xbox Series X', 10, ['xbox', 'xbox series s']), a('PlayStation 4', 10, ['ps4']),
          a('PlayStation 2', 15, ['ps2']), a('Wii', 15, ['nintendo wii']), a('Game Boy', 15, ['gameboy']), a('Nintendo DS', 15, ['ds', 'dsi', 'ds lite']), a('Xbox One', 15), a('Xbox 360', 15),
          a('Nintendo 64', 30, ['n64']), a('PlayStation 3', 30, ['ps3']), a('PlayStation 1', 30, ['ps1', 'psx']), a('GameCube', 30, ['nintendo gamecube']), a('Nintendo 3DS', 30, ['3ds', '2ds']), a('Game Boy Advance', 30, ['gba', 'gameboy advance', 'gba sp']), a('Game Boy Color', 30, ['gbc']), a('PSP', 30, ['playstation portable']), a('Steam Deck', 30),
          a('SNES', 60, ['super nintendo', 'super famicom']), a('NES', 60, ['famicom', 'nintendo entertainment system']), a('Sega Genesis', 60, ['mega drive', 'genesis']), a('Wii U', 60), a('Xbox', 60, ['original xbox']), a('Atari 2600', 60, ['atari']), a('ROG Ally', 60, ['asus rog ally']), a('Nintendo Switch 2', 60, ['switch 2']),
          a('Sega Dreamcast', 85, ['dreamcast']), a('PS Vita', 85, ['playstation vita', 'vita']), a('Sega Saturn', 85, ['saturn']), a('Sega Game Gear', 85, ['game gear']), a('Sega Master System', 85, ['master system']), a('Atari 5200', 85), a('Atari 7800', 85), a('Playdate', 85), a('Analogue Pocket', 85),
          a('TurboGrafx-16', 100, ['pc engine', 'turbografx']), a('Neo Geo', 100, ['neo geo pocket']), a('Virtual Boy', 100), a('3DO', 100), a('ColecoVision', 100), a('Intellivision', 100), a('Atari Jaguar', 100, ['jaguar']), a('Atari Lynx', 100), a('WonderSwan', 100), a('N-Gage', 100, ['n gage']), a('Ouya', 100), a('CD-i', 100, ['philips cdi']), a('Vectrex', 100), a('Magnavox Odyssey', 100, ['odyssey']),
        ],
      },
      {
        id: 'gm-villains',
        prompt: 'Name a famous video game villain',
        answers: [
          a('Bowser', 10, ['king koopa']), a('Dr. Eggman', 10, ['eggman', 'robotnik', 'dr robotnik']), a('Ganondorf', 10, ['ganon']), a('Ender Dragon', 10),
          a('Sephiroth', 15), a('Springtrap', 15, ['william afton']), a('Wario', 15), a('Waluigi', 15), a('Herobrine', 15), a('Sans', 15), a('Flowey', 15),
          a('GLaDOS', 30), a('King Dedede', 30, ['dedede']), a('Ridley', 30), a('Dr. Wily', 30, ['wily']), a('M. Bison', 30, ['bison']), a('King K. Rool', 30, ['k rool']), a('Alduin', 30), a('Handsome Jack', 30), a('Albert Wesker', 30, ['wesker']), a('Vaas Montenegro', 30, ['vaas']), a('Moon Lord', 30), a('Shao Kahn', 30), a('Heihachi', 30, ['kazuya']),
          a('Kefka', 60), a('Wheatley', 60), a('Big Smoke', 60), a('Micah Bell', 60, ['micah']), a('Dutch van der Linde', 60), a('Makarov', 60, ['vladimir makarov']), a('General Shepherd', 60), a('Nemesis', 60), a('Pyramid Head', 60), a('Lady Dimitrescu', 60), a('Baldur', 60), a('Odin', 60), a('Zeus', 60), a('Pagan Min', 60), a('Joseph Seed', 60), a('The Illusive Man', 60), a('Arthas', 60, ['lich king']),
          a('Porky Minch', 85, ['pokey']), a('Andrew Ryan', 85), a('Frank Fontaine', 85, ['atlas']), a('Giygas', 85), a('Dr. Cortex', 85, ['neo cortex']), a('Psycho Mantis', 85), a('Liquid Snake', 85), a('Revolver Ocelot', 85, ['ocelot']), a('G-Man', 85, ['gman']), a('Miraak', 85), a('Dagoth Ur', 85), a('Saren', 85), a('Majora', 85), a('Shadow Queen', 85), a('Fawful', 85), a('Count Bleck', 85), a('Emet-Selch', 85),
          a('Sovereign', 100), a('SHODAN', 100), a("Gaunter O'Dimm", 100), a('Eredin', 100), a('Kreia', 100, ['darth traya']), a('Luca Blight', 100), a('Jon Irenicus', 100), a('Kerrigan', 100), a('Oryx', 100), a('The Witness', 100), a('Yaldabaoth', 100), a('Takuto Maruki', 100, ['maruki']), a('Nyx', 100), a('Lavos', 100),
        ],
      },
      {
        id: 'gm-retro',
        prompt: 'Name a classic retro arcade or 8-bit game',
        answers: [
          a('Pac-Man', 10, ['pacman']), a('Tetris', 10), a('Donkey Kong', 10), a('Super Mario Bros.', 10, ['super mario', 'mario bros']),
          a('Space Invaders', 15), a('Galaga', 15), a('Pong', 15), a('Frogger', 15), a('Duck Hunt', 15),
          a('Asteroids', 30), a('Centipede', 30), a('Street Fighter II', 30, ['street fighter']), a('Ms. Pac-Man', 30, ['ms pacman']), a('Dig Dug', 30), a('The Legend of Zelda', 30, ['zelda']), a('Metroid', 30), a('Mega Man', 30), a('Sonic the Hedgehog', 30),
          a('Contra', 60), a('Castlevania', 60), a('Punch-Out!!', 60, ['punch out', 'mike tyson punch out']), a('Q*bert', 60, ['qbert']), a('Joust', 60), a('Paperboy', 60), a('Mortal Kombat', 60), a('NBA Jam', 60), a('Out Run', 60, ['outrun']), a('Double Dragon', 60), a('Golden Axe', 60), a('Bubble Bobble', 60), a('Excitebike', 60), a('Tetris Attack', 60),
          a('Defender', 85), a('Tempest', 85), a('Galaxian', 85), a('Missile Command', 85), a('Breakout', 85), a('BurgerTime', 85), a('Metal Slug', 85), a('Ninja Gaiden', 85), a('Kid Icarus', 85), a('Ice Climber', 85), a('Balloon Fight', 85), a('Gauntlet', 85), a('R-Type', 85, ['r type']),
          a('Polybius', 100), a('Robotron: 2084', 100, ['robotron']), a('Sinistar', 100), a("Ghosts 'n Goblins", 100, ['ghosts n goblins']), a('Tapper', 100), a('Marble Madness', 100), a('Dragon\'s Lair', 100, ['dragons lair']), a('Gyruss', 100), a('Zaxxon', 100), a('Moon Patrol', 100), a('Elevator Action', 100), a('Tron', 100), a('Berzerk', 100),
        ],
      },
      {
        id: 'gm-indie',
        prompt: 'Name a famous indie video game',
        answers: [
          a('Undertale', 10), a('Terraria', 10), a('Minecraft', 10), a('Among Us', 10),
          a('Hollow Knight', 15), a('Stardew Valley', 15), a('Cuphead', 15), a('Geometry Dash', 15), a('Five Nights at Freddy\'s', 15, ['fnaf']),
          a('Celeste', 30), a('Hades', 30), a('Friday Night Funkin', 30, ['fnf']), a('Deltarune', 30), a('Subnautica', 30), a('Balatro', 30), a('Lethal Company', 30), a('Phasmophobia', 30), a('Fall Guys', 30), a('Rocket League', 30), a('Garry\'s Mod', 30, ['gmod']), a('Bendy and the Ink Machine', 30, ['bendy']), a('Poppy Playtime', 30),
          a('Dead Cells', 60), a('Shovel Knight', 60), a('Ori and the Blind Forest', 60, ['ori', 'ori and the will of the wisps']), a('Vampire Survivors', 60), a('Slay the Spire', 60), a('Binding of Isaac', 60, ['the binding of isaac', 'isaac']), a('Outer Wilds', 60), a('Hotline Miami', 60), a('Enter the Gungeon', 60), a('Ultrakill', 60), a('Untitled Goose Game', 60), a('Inside', 60), a('Limbo', 60), a('Little Nightmares', 60), a('Doki Doki Literature Club', 60, ['ddlc']), a('Omori', 60), a('A Hat in Time', 60), a('Risk of Rain 2', 60, ['risk of rain']), a('Cult of the Lamb', 60), a('Palworld', 60), a('Dave the Diver', 60),
          a('Disco Elysium', 85), a('Tunic', 85), a('Baba Is You', 85), a('Super Meat Boy', 85), a('Fez', 85), a('Braid', 85), a('Cave Story', 85), a('Darkest Dungeon', 85), a('Inscryption', 85), a('Papers, Please', 85, ['papers please']), a('Return of the Obra Dinn', 85, ['obra dinn']), a('Slime Rancher', 85), a('Pizza Tower', 85), a('Katana Zero', 85), a('FTL', 85, ['faster than light']), a('Into the Breach', 85), a('Spelunky', 85), a('Dredge', 85), a('Animal Well', 85), a('Neon White', 85),
          a('Rain World', 100), a('Kentucky Route Zero', 100), a('Noita', 100), a('Crosscode', 100), a('Hyper Light Drifter', 100), a('Night in the Woods', 100), a('Gris', 100), a('OneShot', 100), a('LISA', 100), a('Fear & Hunger', 100, ['fear and hunger']), a('Signalis', 100), a('Mouthwashing', 100), a('Caves of Qud', 100), a('Kenshi', 100),
        ],
      },
      {
        id: 'gm-kanto-pokemon',
        prompt: 'Name an original Kanto (Gen 1) Pokémon',
        answers: [
          a('Pikachu', 10), a('Charizard', 10), a('Bulbasaur', 10), a('Squirtle', 10), a('Charmander', 10), a('Eevee', 10),
          a('Mewtwo', 15), a('Mew', 15), a('Gengar', 15), a('Snorlax', 15), a('Jigglypuff', 15), a('Meowth', 15), a('Magikarp', 15), a('Gyarados', 15),
          a('Dragonite', 30), a('Arcanine', 30), a('Psyduck', 30), a('Ditto', 30), a('Ivysaur', 30), a('Venusaur', 30), a('Charmeleon', 30), a('Wartortle', 30), a('Blastoise', 30), a('Raichu', 30), a('Vaporeon', 30), a('Jolteon', 30), a('Flareon', 30), a('Geodude', 30), a('Onix', 30), a('Diglett', 30), a('Zapdos', 30), a('Articuno', 30), a('Moltres', 30),
          a('Lapras', 60), a('Alakazam', 60), a('Machamp', 60), a('Golem', 60), a('Gastly', 60), a('Haunter', 60), a('Growlithe', 60), a('Vulpix', 60), a('Ninetales', 60), a('Pidgey', 60), a('Pidgeot', 60), a('Rattata', 60), a('Caterpie', 60), a('Butterfree', 60), a('Weedle', 60), a('Beedrill', 60), a('Ekans', 60), a('Arbok', 60), a('Zubat', 60), a('Golbat', 60), a('Oddish', 60), a('Abra', 60), a('Kadabra', 60), a('Machop', 60), a('Slowpoke', 60), a('Slowbro', 60), a('Magnemite', 60), a('Magneton', 60), a('Cubone', 60), a('Marowak', 60), a('Koffing', 60), a('Weezing', 60), a('Rhyhorn', 60), a('Chansey', 60), a('Staryu', 60), a('Starmie', 60), a('Electabuzz', 60), a('Magmar', 60), a('Dratini', 60), a('Dragonair', 60),
          a('Porygon', 85), a('Kangaskhan', 85), a('Scyther', 85), a('Aerodactyl', 85), a('Nidoking', 85), a('Nidoqueen', 85), a('Clefairy', 85), a('Clefable', 85), a('Wigglytuff', 85), a('Sandshrew', 85), a('Sandslash', 85), a('Poliwag', 85), a('Poliwhirl', 85), a('Poliwrath', 85), a('Bellsprout', 85), a('Victreebel', 85), a('Tentacool', 85), a('Tentacruel', 85), a('Ponyta', 85), a('Rapidash', 85), a('Doduo', 85), a('Dodrio', 85), a('Grimer', 85), a('Muk', 85), a('Shellder', 85), a('Cloyster', 85), a('Voltorb', 85), a('Electrode', 85), a('Hitmonlee', 85), a('Hitmonchan', 85), a('Tauros', 85), a('Jynx', 85), a('Kabuto', 85), a('Kabutops', 85), a('Omanyte', 85),
          a('Tangela', 100), a("Farfetch'd", 100, ['farfetchd']), a('Mr. Mime', 100, ['mr mime']), a('Pinsir', 100), a('Omastar', 100), a('Exeggutor', 100), a('Exeggcute', 100), a('Lickitung', 100), a('Paras', 100), a('Parasect', 100), a('Venonat', 100), a('Venomoth', 100), a('Mankey', 100), a('Primeape', 100), a('Seel', 100), a('Dewgong', 100), a('Drowzee', 100), a('Hypno', 100), a('Krabby', 100), a('Kingler', 100), a('Horsea', 100), a('Seadra', 100), a('Goldeen', 100), a('Seaking', 100), a('Golduck', 100), a('Spearow', 100), a('Fearow', 100), a('Metapod', 100), a('Kakuna', 100), a('Pidgeotto', 100), a('Raticate', 100), a('Nidoran', 100), a('Nidorino', 100), a('Nidorina', 100), a('Persian', 100), a('Gloom', 100), a('Vileplume', 100), a('Dugtrio', 100), a('Weepinbell', 100), a('Graveler', 100), a('Machoke', 100), a('Rhydon', 100),
        ],
      },
      {
        id: 'gm-mario-kart',
        prompt: 'Name a Mario Kart item or course',
        answers: [
          a('Blue Shell', 10, ['spiny shell']), a('Rainbow Road', 10), a('Banana', 10, ['banana peel']), a('Red Shell', 10), a('Green Shell', 10),
          a('Mushroom', 15), a('Coconut Mall', 15), a('Star', 15, ['super star']), a('Bullet Bill', 15), a('Bob-omb', 15, ['bobomb']),
          a('Blooper', 30), a('Moo Moo Meadows', 30), a("Bowser's Castle", 30, ['bowser castle']), a('Lightning', 30), a('Golden Mushroom', 30), a('Mario Circuit', 30), a('Luigi Circuit', 30), a('Peach Beach', 30), a('Koopa Troopa Beach', 30),
          a('Boo', 60), a('Waluigi Pinball', 60), a('Maple Treeway', 60), a('Baby Park', 60), a('Mushroom Gorge', 60), a('Toad Harbor', 60), a('Sunshine Airport', 60), a('Mount Wario', 60), a('Big Blue', 60), a('Mute City', 60), a('Triple Mushrooms', 60), a('Triple Red Shells', 60), a('Triple Green Shells', 60), a('Triple Bananas', 60), a('Fire Flower', 60), a('Boomerang Flower', 60), a('Coin', 60), a('Super Horn', 60),
          a('Feather', 85), a('Crazy Eight', 85, ['lucky seven']), a('Koopa Cape', 85), a('Toad\'s Turnpike', 85), a('Wario Stadium', 85), a('Wario Gold Mine', 85, ["wario's gold mine"]), a('Daisy Cruiser', 85), a('DK Summit', 85), a('DK Mountain', 85), a('Delfino Square', 85), a('Airship Fortress', 85), a('Tick-Tock Clock', 85), a('Shy Guy Falls', 85), a('Electrodrome', 85), a('Cloudtop Cruise', 85), a('Piranha Plant', 85), a('Mega Mushroom', 85),
          a('Thunder Cloud', 100), a('POW Block', 100), a('Fake Item Box', 100), a('Ribbon Road', 100), a('Cheese Land', 100), a('Choco Mountain', 100), a('Banshee Boardwalk', 100), a('Kalimari Desert', 100), a('Grumble Volcano', 100), a('Sherbet Land', 100), a('Dry Dry Ruins', 100), a('Moonview Highway', 100), a('Bone-Dry Dunes', 100), a('Dolphin Shoals', 100), a('Wild Woods', 100), a('Piranha Plant Slide', 100), a('Giant Banana', 100), a('Heart', 100),
        ],
      },
      {
        id: 'gm-undertale',
        prompt: 'Name a character or boss from Undertale / Deltarune',
        answers: [
          a('Sans', 10), a('Papyrus', 10), a('Frisk', 10), a('Flowey', 10),
          a('Toriel', 15), a('Undyne', 15), a('Kris', 15), a('Asgore', 15), a('Chara', 15),
          a('Mettaton', 30, ['mettaton ex', 'mettaton neo']), a('Alphys', 30), a('Ralsei', 30), a('Susie', 30), a('Spamton', 30, ['spamton neo']), a('Asriel', 30, ['asriel dreemurr']), a('Muffet', 30),
          a('Lancer', 60), a('Jevil', 60), a('Napstablook', 60), a('Temmie', 60), a('Queen', 60), a('Noelle', 60), a('Berdly', 60), a('Gaster', 60, ['w d gaster', 'wd gaster']), a('Annoying Dog', 60, ['toby fox']), a('King', 60, ['chaos king']),
          a('Mad Dummy', 85, ['mad mew mew']), a('Rouxls Kaard', 85), a('Grillby', 85), a('Monster Kid', 85), a('Greater Dog', 85), a('Lesser Dog', 85), a('Dogamy', 85), a('Dogaressa', 85), a('Froggit', 85), a('Whimsun', 85), a('Seam', 85), a('Rudy', 85), a('Dess', 85), a('Tenna', 85), a('Roaring Knight', 85, ['the knight']),
          a('Burgerpants', 100), a('Nice Cream Guy', 100), a('Gerson', 100), a('Bratty', 100), a('Catty', 100), a('So Sorry', 100), a('Glyde', 100), a('Heats Flamesman', 100), a('Onionsan', 100), a('River Person', 100), a('Snowdrake', 100), a('Aaron', 100), a('Tsunderplane', 100), a('Royal Guards', 100), a('Tasque Manager', 100), a('Sweet Capn Cakes', 100),
        ],
      },
      {
        id: 'gm-terraria',
        prompt: 'Name a Terraria boss, biome, or iconic weapon',
        answers: [
          a('Eye of Cthulhu', 10), a('Moon Lord', 10), a('Wall of Flesh', 10), a('Zenith', 10),
          a('Skeletron', 15), a('Corruption', 15), a('Crimson', 15), a('King Slime', 15), a('Terra Blade', 15),
          a('Plantera', 30), a('Duke Fishron', 30), a('Eater of Worlds', 30), a('Hallow', 30, ['the hallow']), a('Brain of Cthulhu', 30), a('Queen Bee', 30), a('Golem', 30), a('The Twins', 30, ['twins']), a('The Destroyer', 30, ['destroyer']), a('Skeletron Prime', 30), a('Jungle', 30), a('Dungeon', 30), a('Underworld', 30, ['hell']),
          a('Empress of Light', 60), a('Meowmere', 60), a('Lunatic Cultist', 60), a('Last Prism', 60), a('Starfury', 60), a('Star Wrath', 60), a('Night\'s Edge', 60, ['nights edge']), a('Excalibur', 60), a('True Excalibur', 60), a('True Night\'s Edge', 60), a('Solar Eruption', 60), a('Daybreak', 60), a('Vortex Beater', 60), a('Phantasm', 60), a('S.D.M.G.', 60, ['sdmg']), a('Minishark', 60), a('Megashark', 60), a('Terraprisma', 60), a('Forest', 60), a('Desert', 60), a('Snow', 60, ['tundra']), a('Ocean', 60),
          a('Queen Slime', 85), a('Deerclops', 85), a('Flying Dutchman', 85), a('Mourning Wood', 85), a('Pumpking', 85), a('Ice Queen', 85), a('Martian Saucer', 85), a('Onyx Blaster', 85), a('Blade of Grass', 85), a('Muramasa', 85), a('Fiery Greatsword', 85, ['volcano']), a('Vampire Knives', 85), a('Razorblade Typhoon', 85), a('Glowing Mushroom', 85, ['mushroom biome']), a('Temple', 85, ['jungle temple']), a('Shimmer', 85, ['aether']),
          a('Betsy', 100), a('Ogre', 100), a('Dark Mage', 100), a('Dreadnautilus', 100), a('Everscream', 100), a('Santa-NK1', 100), a('Torch God', 100), a('Mechdusa', 100), a('Copper Shortsword', 100), a('Enchanted Sword', 100), a('Arkhalis', 100), a('Terragrim', 100), a('Celebration Mk2', 100), a('Granite Cave', 100), a('Marble Cave', 100), a('Spider Nest', 100),
        ],
      },
      {
        id: 'gm-geometry-dash',
        prompt: 'Name a Geometry Dash official level, gamemode, or icon',
        answers: [
          a('Stereo Madness', 10), a('Bloodbath', 10), a('Cube', 10), a('Ship', 10), a('Wave', 10),
          a('Back On Track', 15), a('Polargeist', 15), a('Dash', 15), a('Deadlocked', 15), a('Clubstep', 15), a('Ball', 15),
          a('UFO', 30), a('Spider', 30), a('Robot', 30), a('Dry Out', 30), a('Base After Base', 30), a('Jumper', 30), a('Fingerdash', 30), a('Geometrical Dominator', 30), a('Electrodynamix', 30),
          a('Theory of Everything', 60, ['toe']), a('Theory of Everything 2', 60, ['toe 2']), a('Blast Processing', 60), a('Hexagon Force', 60), a('Swing', 60, ['swingcopter']), a("Can't Let Go", 60, ['cant let go']), a('Time Machine', 60), a('Cycles', 60), a('xStep', 60), a('Clutterfunk', 60),
          a('Electroman Adventures', 85), a('The Challenge', 85), a('The Tower', 85), a('The Sewers', 85), a('The Cellar', 85), a('The Secret Hollow', 85),
          a('Airborne Robots', 100), a('The Seven Seas', 100), a('Viking Arena', 100), a('Press Start', 100), a('Nock Em', 100), a('Power Trip', 100), a('Payload', 100), a('Beast Mode', 100), a('Machina', 100), a('Years', 100), a('Frontlines', 100), a('Space Pirates', 100), a('Striker', 100), a('Embers', 100), a('Round 1', 100), a('Monster Dance Off', 100),
        ],
      },
      {
        id: 'gm-studios',
        prompt: 'Name a famous video game developer or publisher',
        answers: [
          a('Nintendo', 10), a('Mojang', 10), a('Epic Games', 10), a('Rockstar Games', 10, ['rockstar']), a('Roblox Corporation', 10, ['roblox']),
          a('Valve', 15), a('Sony', 15, ['playstation studios', 'sony interactive entertainment']), a('EA', 15, ['electronic arts']), a('Ubisoft', 15), a('Activision', 15, ['activision blizzard']), a('Microsoft', 15, ['xbox game studios']),
          a('Sega', 30), a('Capcom', 30), a('Square Enix', 30), a('Riot Games', 30), a('Bethesda', 30), a('Blizzard', 30, ['blizzard entertainment']), a('Supercell', 30), a('Scott Cawthon', 30), a('InnerSloth', 30),
          a('FromSoftware', 60), a('Bandai Namco', 60), a('Konami', 60), a('CD Projekt Red', 60, ['cd projekt']), a('Naughty Dog', 60), a('Insomniac Games', 60, ['insomniac']), a('Santa Monica Studio', 60), a('Bungie', 60), a('2K Games', 60, ['2k', 'take two']), a('Toby Fox', 60), a('Team Cherry', 60), a('Re-Logic', 60), a('ConcernedApe', 60), a('Steel Wool Studios', 60), a('miHoYo', 60, ['hoyoverse']), a('Game Freak', 60), a('HAL Laboratory', 60),
          a('Supergiant Games', 85, ['supergiant']), a('Larian Studios', 85, ['larian']), a('Atlus', 85), a('Respawn Entertainment', 85, ['respawn']), a('BioWare', 85), a('Obsidian Entertainment', 85, ['obsidian']), a('id Software', 85), a('Devolver Digital', 85), a('Kojima Productions', 85), a('Guerrilla Games', 85), a('Sucker Punch', 85), a('Rare', 85), a('Monolith Soft', 85), a('Gearbox', 85),
          a('Remedy Entertainment', 100, ['remedy']), a('Arkane Studios', 100), a('PlatinumGames', 100), a('Hazelight Studios', 100), a('Coffee Stain Studios', 100), a('Mega Crit', 100), a('Maddy Makes Games', 100), a('LocalThunk', 100), a('Ghost Ship Games', 100), a('Facepunch Studios', 100), a('Zeekerss', 100), a('Hakita', 100),
        ],
      },
      {
        id: 'gm-sidekicks',
        prompt: 'Name an iconic video game sidekick or companion',
        answers: [
          a('Luigi', 10), a('Tails', 10), a('Yoshi', 10), a('Pikachu', 10),
          a('Toad', 15), a('Diddy Kong', 15), a('Cappy', 15), a('Cortana', 15),
          a('Navi', 30), a('Clank', 30), a('Atreus', 30), a('Ellie', 30), a('Kazooie', 30), a('Wheatley', 30), a('Dogmeat', 30), a('Ralsei', 30),
          a('Garrus', 60, ['garrus vakarian']), a('Elizabeth', 60), a('Midna', 60), a('Roach', 60), a('Mimir', 60), a('Companion Cube', 60, ['weighted companion cube']), a('Chao', 60), a('Aku Aku', 60), a('Sparx', 60), a('Morgana', 60), a('Aigis', 60), a('BD-1', 60), a('Palico', 60), a('Oatchi', 60), a('Claptrap', 60),
          a('BT-7274', 85, ['bt']), a('Lydia', 85), a('Agro', 85), a('Trico', 85), a('Tatl', 85), a('Fi', 85), a('King of Red Lions', 85), a('Rush', 85), a('Paimon', 85), a('Shadowheart', 85), a('Astarion', 85), a('Karlach', 85), a('Tali', 85), a('Dom Santiago', 85), a('Alyx Vance', 85),
          a('Kim Kitsuragi', 100), a('Murray', 100), a('Bentley', 100), a('Daxter', 100), a('Sully', 100), a('E.D.I.', 100, ['edi']), a('HK-47', 100), a('GlaDOS Potato', 100, ['potatos']), a('Boshi', 100), a('Fludd', 100, ['f l u d d']), a('Huey', 100), a('Nick Valentine', 100),
        ],
      },
      {
        id: 'gm-sandbox-survival',
        prompt: 'Name a famous sandbox or survival game',
        answers: [
          a('Minecraft', 10), a('Terraria', 10), a('Roblox', 10),
          a("Garry's Mod", 15, ['gmod']), a('Rust', 15), a('Ark: Survival Evolved', 15, ['ark', 'ark survival ascended']), a('Subnautica', 15), a('The Sims', 15, ['sims 4']),
          a('The Forest', 30, ['sons of the forest']), a('Valheim', 30), a("Don't Starve", 30, ['dont starve', 'dont starve together']), a('Raft', 30), a('Palworld', 30), a("No Man's Sky", 30, ['no mans sky']), a('Grounded', 30), a('DayZ', 30),
          a('7 Days to Die', 60), a('Green Hell', 60), a('Project Zomboid', 60), a('RimWorld', 60), a('Factorio', 60), a('Satisfactory', 60), a('The Long Dark', 60), a('Slime Rancher', 60), a('State of Decay', 60), a('Teardown', 60), a('People Playground', 60), a('LittleBigPlanet', 60),
          a('Astroneer', 85), a('Starbound', 85), a('Oxygen Not Included', 85), a('Dwarf Fortress', 85), a('Eco', 85), a('Conan Exiles', 85), a('V Rising', 85), a('Enshrouded', 85), a('Core Keeper', 85), a('Necesse', 85), a('Scrap Mechanic', 85), a('Trailmakers', 85),
          a('Kenshi', 100), a('Cataclysm: Dark Days Ahead', 100, ['cataclysm']), a('Barotrauma', 100), a('Space Engineers', 100), a('Vintage Story', 100), a('Abiotic Factor', 100), a('KSP', 100, ['kerbal space program']), a('Besiege', 100), a('Universe Sandbox', 100),
        ],
      },
      {
        id: 'gm-legendary-pokemon',
        prompt: 'Name a Legendary or Mythical Pokémon',
        answers: [
          a('Mewtwo', 10), a('Mew', 10), a('Rayquaza', 10), a('Arceus', 10),
          a('Lugia', 15), a('Kyogre', 15), a('Groudon', 15), a('Dialga', 15), a('Palkia', 15), a('Zapdos', 15), a('Articuno', 15), a('Moltres', 15),
          a('Giratina', 30), a('Ho-Oh', 30, ['ho oh']), a('Zacian', 30), a('Zamazenta', 30), a('Reshiram', 30), a('Zekrom', 30), a('Darkrai', 30), a('Celebi', 30), a('Jirachi', 30), a('Entei', 30), a('Raikou', 30), a('Suicune', 30), a('Latios', 30), a('Latias', 30),
          a('Deoxys', 60), a('Kyurem', 60), a('Necrozma', 60), a('Eternatus', 60), a('Miraidon', 60), a('Koraidon', 60), a('Solgaleo', 60), a('Lunala', 60), a('Xerneas', 60), a('Yveltal', 60), a('Zygarde', 60), a('Genesect', 60), a('Victini', 60), a('Keldeo', 60), a('Shaymin', 60), a('Lucario', 60), a('Regirock', 60), a('Regice', 60), a('Registeel', 60), a('Regigigas', 60), a('Cresselia', 60), a('Heatran', 60), a('Cosmog', 60), a('Ogerpon', 60), a('Terapagos', 60),
          a('Marshadow', 85), a('Zeraora', 85), a('Meloetta', 85), a('Diancie', 85), a('Hoopa', 85), a('Volcanion', 85), a('Magearna', 85), a('Meltan', 85), a('Melmetal', 85), a('Manaphy', 85), a('Phione', 85), a('Uxie', 85), a('Mesprit', 85), a('Azelf', 85), a('Cobalion', 85), a('Terrakion', 85), a('Virizion', 85), a('Tornadus', 85), a('Thundurus', 85), a('Landorus', 85), a('Tapu Koko', 85), a('Tapu Lele', 85), a('Tapu Bulu', 85), a('Tapu Fini', 85), a('Kubfu', 85), a('Urshifu', 85), a('Calyrex', 85),
          a('Regieleki', 100), a('Regidrago', 100), a('Enamorus', 100), a('Zarude', 100), a('Pecharunt', 100), a('Chien-Pao', 100, ['chien pao']), a('Chi-Yu', 100, ['chi yu']), a('Ting-Lu', 100, ['ting lu']), a('Wo-Chien', 100, ['wo chien']), a('Okidogi', 100), a('Munkidori', 100), a('Fezandipiti', 100), a('Glastrier', 100), a('Spectrier', 100), a('Cosmoem', 100), a('Silvally', 100), a('Type: Null', 100, ['type null']),
        ],
      },
      {
        id: 'gm-songs',
        prompt: 'Name an iconic video game song or soundtrack theme',
        answers: [
          a('Megalovania', 10), a('Sweden', 10, ['c418 sweden']), a('Super Mario Bros. Theme', 10, ['mario theme', 'ground theme']),
          a('Halo Theme', 15, ['mjolnir mix']), a('Green Hill Zone', 15), a('Tetris Theme', 15, ['korobeiniki']), a('Pigstep', 15), a('Wii Sports Theme', 15), a('Mii Channel Theme', 15),
          a('Gerudo Valley', 30), a('Still Alive', 30), a('One-Winged Angel', 30, ['one winged angel']), a('Subwoofer Lullaby', 30), a('Wet Hands', 30), a('Coconut Mall', 30), a('Hopes and Dreams', 30), a('Song of Storms', 30), a('Aria Math', 30), a('Otherside', 30),
          a('Gusty Garden Galaxy', 60), a('Snake Eater', 60), a('Bury the Light', 60), a('Rip & Tear', 60, ['bfg division', 'the only thing they fear is you']), a('Want You Gone', 60), a('Spider Dance', 60), a('Death by Glamour', 60), a('Undertale', 60), a('Last Surprise', 60), a('Rivers in the Desert', 60), a('Beneath the Mask', 60), a('City Escape', 60, ['escape from the city']), a('Live and Learn', 60), a('Dire, Dire Docks', 60, ['dire dire docks']), a('Bob-omb Battlefield', 60), a('Rainbow Road', 60), a('Gourmet Race', 60), a('Lavender Town', 60), a('Cynthia Theme', 60), a('Dragonborn', 60, ['skyrim theme']), a('Delfino Plaza', 60),
          a('Dearly Beloved', 85), a('Simple and Clean', 85), a('Baba Yetu', 85), a('Stickerbush Symphony', 85), a('Aquatic Ambience', 85), a('Zelda\'s Lullaby', 85), a('Lost Woods', 85, ['sarias song']), a('To Zanarkand', 85), a('Weight of the World', 85), a('City of Tears', 85), a('Sealed Vessel', 85), a('Ludwig, the Holy Blade', 85), a('Order', 85), a('The World Revolving', 85), a('BIG SHOT', 85, ['big shot']), a('Jump Up, Super Star!', 85, ['jump up super star']),
          a('Corridors of Time', 100), a('Plin Plin Plon', 100, ['gwyn theme', 'gwyn lord of cinder']), a('Bloody Tears', 100), a('Vampire Killer', 100), a('Dr. Wily Stage 1', 100), a('E1M1', 100, ['at dooms gate']), a('Unshaken', 100), a('May I Stand Unshaken', 100), a('Rules of Nature', 100), a('It Has To Be This Way', 100), a('Proof of a Hero', 100), a('Moon Over the Castle', 100), a('115', 100),
        ],
      },
      {
        id: 'gm-zelda-games',
        prompt: 'Name a Legend of Zelda game title',
        answers: [
          a('Breath of the Wild', 10, ['botw']), a('Tears of the Kingdom', 10, ['totk']), a('Ocarina of Time', 10, ['oot']), a("Majora's Mask", 10, ['majoras mask']),
          a('Twilight Princess', 15), a('The Wind Waker', 15, ['wind waker']), a('The Legend of Zelda', 15, ['zelda 1']), a('Skyward Sword', 15),
          a('A Link to the Past', 30, ['alttp']), a("Link's Awakening", 30, ['links awakening']), a('Echoes of Wisdom', 30), a('Hyrule Warriors', 30), a('Age of Calamity', 30, ['hyrule warriors age of calamity']), a('A Link Between Worlds', 30),
          a('The Minish Cap', 60, ['minish cap']), a('Phantom Hourglass', 60), a('Spirit Tracks', 60), a('Four Swords', 60), a('Four Swords Adventures', 60), a('Age of Imprisonment', 60),
          a('Oracle of Seasons', 85), a('Oracle of Ages', 85), a('Zelda II: The Adventure of Link', 85, ['zelda 2', 'adventure of link']), a('Tri Force Heroes', 85), a("Link's Crossbow Training", 85),
          a('Cadence of Hyrule', 100), a('Freshly-Picked Tingle\'s Rosy Rupeeland', 100, ['tingles rosy rupeeland']), a('BS The Legend of Zelda', 100), a('Wand of Gamelon', 100), a('Faces of Evil', 100), a('Zelda\'s Adventure', 100),
        ],
      },
      {
        id: 'gm-sonic',
        prompt: 'Name a Sonic the Hedgehog character or zone',
        answers: [
          a('Sonic', 10, ['sonic the hedgehog']), a('Tails', 10, ['miles prower']), a('Knuckles', 10), a('Shadow', 10, ['shadow the hedgehog']),
          a('Dr. Eggman', 15, ['eggman', 'robotnik', 'dr robotnik']), a('Amy Rose', 15, ['amy']), a('Green Hill Zone', 15, ['green hill']),
          a('Metal Sonic', 30), a('Silver', 30), a('Rouge', 30, ['rouge the bat']), a('Chemical Plant Zone', 30, ['chemical plant']), a('Cream', 30, ['cream the rabbit']), a('Super Sonic', 30),
          a('Blaze', 60, ['blaze the cat']), a('Chaos', 60), a('Chao', 60), a('City Escape', 60), a('Big the Cat', 60, ['big']), a('Vector', 60), a('Espio', 60), a('Charmy', 60), a('Sky Sanctuary', 60), a('Emerald Hill Zone', 60), a('Marble Zone', 60), a('Spring Yard Zone', 60), a('Labyrinth Zone', 60), a('Casino Night Zone', 60), a('Angel Island Zone', 60), a('Speed Highway', 60), a('Radical Highway', 60),
          a('Mephiles', 85), a('Tikal', 85), a('E-123 Omega', 85, ['omega']), a('Stardust Speedway', 85), a('Hydrocity Zone', 85), a('Ice Cap Zone', 85), a('Lava Reef Zone', 85), a('Studiopolis Zone', 85), a('Jet the Hawk', 85, ['jet']), a('Wave the Swallow', 85), a('Storm the Albatross', 85), a('Sage', 85), a('Infinite', 85), a('Zavok', 85), a('Orbot', 85), a('Cubot', 85),
          a('Mighty', 100, ['mighty the armadillo']), a('Ray', 100, ['ray the flying squirrel']), a('Fang', 100, ['nack the weasel']), a('Honey the Cat', 100), a('E-102 Gamma', 100, ['gamma']), a('Emerl', 100), a('Chip', 100, ['light gaia']), a('Black Doom', 100), a('Flying Battery Zone', 100), a('Death Egg Zone', 100), a('Pumpkin Hill', 100), a('Crisis City', 100), a('Rooftop Run', 100),
        ],
      },
      {
        id: 'gm-fps',
        prompt: 'Name a famous FPS / shooter game or franchise',
        answers: [
          a('Call of Duty', 10, ['cod', 'warzone', 'black ops', 'modern warfare']), a('Fortnite', 10), a('Valorant', 10), a('Counter-Strike', 10, ['csgo', 'cs2', 'counter strike']),
          a('Apex Legends', 15, ['apex']), a('Overwatch', 15, ['overwatch 2']), a('Halo', 15, ['halo infinite', 'halo 3']), a('Rainbow Six Siege', 15, ['r6', 'siege']),
          a('Doom', 30, ['doom eternal']), a('Destiny', 30, ['destiny 2']), a('Battlefield', 30, ['battlefield 1', 'battlefield 4']), a('Team Fortress 2', 30, ['tf2']), a('PUBG', 30), a('Splatoon', 30), a('Star Wars Battlefront', 30),
          a('Titanfall 2', 60, ['titanfall']), a('Borderlands', 60, ['borderlands 2']), a('BioShock', 60, ['bioshock infinite']), a('Half-Life', 60, ['half life', 'half life 2']), a('Portal', 60, ['portal 2']), a('Far Cry', 60, ['far cry 3', 'far cry 5']), a('Escape from Tarkov', 60, ['tarkov']), a('Payday 2', 60, ['payday']), a('Left 4 Dead 2', 60, ['left 4 dead', 'l4d2']), a('Metro Exodus', 60, ['metro 2033']), a('Wolfenstein', 60), a('Cyberpunk 2077', 60),
          a('Quake', 85), a('Ultrakill', 85), a('Deep Rock Galactic', 85), a('Hunt: Showdown', 85), a('Crysis', 85), a('GoldenEye 007', 85, ['goldeneye']), a('Trepang2', 85), a('Ready or Not', 85), a('Insurgency: Sandstorm', 85), a('The Finals', 85), a('Marvel Rivals', 85), a('Paladins', 85), a('Superhot', 85), a('Neon White', 85),
          a('Unreal Tournament', 100), a('Dusk', 100), a('Amid Evil', 100), a('F.E.A.R.', 100, ['fear']), a('S.T.A.L.K.E.R.', 100, ['stalker']), a('Timesplitters', 100), a('Duke Nukem', 100), a('Serious Sam', 100), a('Tribes', 100), a('Arma 3', 100, ['arma']), a('Hell Let Loose', 100), a('Squad', 100),
        ],
      },
      {
        id: 'gm-rpg',
        prompt: 'Name a famous RPG or open-world adventure game',
        answers: [
          a('Skyrim', 10, ['the elder scrolls', 'elder scrolls']), a('Elden Ring', 10), a('Pokémon', 10, ['pokemon', 'pokemon scarlet', 'pokemon violet']), a('Grand Theft Auto V', 10, ['gta 5', 'gta v', 'gta']), a('Red Dead Redemption 2', 10, ['rdr2', 'red dead']),
          a('The Witcher 3', 15, ['witcher 3', 'witcher']), a('Cyberpunk 2077', 15, ['cyberpunk']), a('Breath of the Wild', 15, ['tears of the kingdom']), a('Fallout', 15, ['fallout 4', 'fallout new vegas', 'fallout 3']), a('Genshin Impact', 15),
          a('Final Fantasy VII', 30, ['final fantasy', 'ff7', 'final fantasy 7']), a('Persona 5', 30, ['persona', 'persona 3', 'persona 4']), a("Baldur's Gate 3", 30, ['baldurs gate 3', 'bg3']), a('Dark Souls', 30, ['dark souls 3']), a('Hogwarts Legacy', 30), a('Ghost of Tsushima', 30), a('Spider-Man', 30, ['marvels spider man']), a('God of War', 30, ['god of war ragnarok']), a('Horizon Zero Dawn', 30, ['horizon forbidden west']), a('World of Warcraft', 30, ['wow']),
          a('Mass Effect', 60, ['mass effect 2']), a('Monster Hunter World', 60, ['monster hunter', 'monster hunter wilds']), a('Oblivion', 60), a('Starfield', 60), a('Assassins Creed Valhalla', 60, ["assassin's creed", 'assassins creed odyssey']), a('Undertale', 60), a('Omori', 60), a('Honkai: Star Rail', 60), a('Bloodborne', 60), a('Sekiro', 60), a('Dragon Age', 60), a('Yakuza', 60, ['like a dragon']), a('Diablo', 60, ['diablo 4']),
          a('Chrono Trigger', 85), a('EarthBound', 85, ['mother 2']), a('Dragon Quest', 85, ['dragon quest xi']), a('Morrowind', 85), a('Xenoblade Chronicles', 85, ['xenoblade']), a('Disco Elysium', 85), a('Octopath Traveler', 85), a('Fire Emblem: Three Houses', 85, ['fire emblem']), a('Paper Mario', 85, ['thousand year door']), a('Mario & Luigi', 85), a('Kingdom Hearts', 85), a('Nier: Automata', 85, ['nier automata']), a('Divinity: Original Sin 2', 85), a('Metaphor: ReFantazio', 85),
          a('Final Fantasy VI', 100, ['ff6']), a('Final Fantasy X', 100, ['ff10']), a('Planescape: Torment', 100), a('KOTOR', 100, ['knights of the old republic']), a('Shin Megami Tensei V', 100, ['shin megami tensei']), a('Suikoden II', 100), a('Golden Sun', 100), a('Skies of Arcadia', 100), a('Tales of Symphonia', 100), a('Pathfinder: Wrath of the Righteous', 100),
        ],
      },
      {
        id: 'gm-hollow-knight',
        prompt: 'Name a character, boss, or area in Hollow Knight',
        answers: [
          a('The Knight', 10, ['ghost', 'knight']), a('Hornet', 10), a('Hollow Knight', 10, ['the hollow knight', 'pure vessel']),
          a('Radiance', 15, ['the radiance', 'absolute radiance']), a('Grimm', 15, ['troupe master grimm', 'nightmare king grimm']), a('Dirtmouth', 15), a('Greenpath', 15),
          a('Mantis Lords', 30, ['sisters of battle']), a('Quirrel', 30), a('City of Tears', 30), a('False Knight', 30, ['failed champion']), a('Cornifer', 30), a('Zote', 30, ['grey prince zote']), a('Forgotten Crossroads', 30),
          a('Broken Vessel', 60, ['lost kin']), a('Deepnest', 60), a('Dung Defender', 60, ['ogrim', 'white defender']), a('Pale King', 60), a('White Palace', 60), a('Path of Pain', 60), a('Soul Master', 60, ['soul tyrant']), a('Crystal Peak', 60), a('Fungal Wastes', 60), a('Soul Sanctum', 60), a('Ancient Basin', 60), a('Kingdom\'s Edge', 60, ['kingdoms edge']), a('Queen\'s Gardens', 60, ['queens gardens']), a('Watcher Knights', 60), a('Nosk', 60), a('The Collector', 60), a('Cloth', 60), a('Sly', 60),
          a('Iselda', 85), a('Myla', 85), a('Bretta', 85), a('Elderbug', 85), a('Seer', 85), a('Grubfather', 85), a('Tiso', 85), a('Brooding Mawlek', 85), a('Crystal Guardian', 85), a('Traitor Lord', 85), a('Uumuu', 85), a('Hive Knight', 85), a('Godhome', 85), a('Fog Canyon', 85), a('Royal Waterways', 85), a('Resting Grounds', 85), a('The Abyss', 85, ['abyss']), a('Howling Cliffs', 85),
          a('Gorb', 100), a('Markoth', 100), a('Xero', 100), a('Elder Hu', 100), a('Galien', 100), a('Marmu', 100), a('No Eyes', 100), a('Oro & Mato', 100), a('Sheo', 100, ['paintmaster sheo']), a('Nailmaster', 100), a('White Lady', 100), a('Salubra', 100), a('Leg Eater', 100), a('Divine', 100), a('Brumm', 100), a('Flukemarm', 100), a('Vengefly King', 100), a('Gruz Mother', 100), a('Massive Moss Charger', 100),
        ],
      },
      {
        id: 'gm-elden-ring',
        prompt: 'Name a boss, weapon, or area in Elden Ring / Dark Souls',
        answers: [
          a('Malenia', 10, ['malenia blade of miquella']), a('Radahn', 10, ['starscourge radahn', 'promised consort radahn']), a('Margit', 10, ['morgott']), a('Godrick', 10, ['godrick the grafted']),
          a('Ranni', 15), a('Limgrave', 15), a('Moonveil', 15), a('Rivers of Blood', 15), a('Caelid', 15), a('Elden Beast', 15), a('Radagon', 15),
          a('Mohg', 30), a('Maliketh', 30), a('Messmer', 30), a('Godfrey', 30, ['hoarah loux']), a('Rykard', 30), a('Rennala', 30), a('Fire Giant', 30), a('Tree Sentinel', 30), a('Leyndell', 30), a('Liurnia', 30), a('Bloodhound\'s Fang', 30, ['bloodhounds fang']), a('Blasphemous Blade', 30),
          a('Ornstein & Smough', 60, ['ornstein', 'smough']), a('Anor Londo', 60), a('Placidusax', 60), a('Astel', 60), a('Blaidd', 60), a('Alexander', 60, ['iron fist alexander']), a('Melina', 60), a('Torrent', 60), a('Blighttown', 60), a('Gwyn', 60), a('Artorias', 60), a('Sif', 60), a('Darkmoon Greatsword', 60, ['moonlight greatsword']), a('Uchigatana', 60), a('Greatsword', 60), a('Claymore', 60), a('Altus Plateau', 60), a('Mountaintops of the Giants', 60), a('Nokron', 60),
          a('Nameless King', 85), a('Slave Knight Gael', 85, ['gael']), a('Darkeater Midir', 85, ['midir']), a('Soul of Cinder', 85), a('Abyss Watchers', 85), a('Pontiff Sulyvahn', 85), a('Dancer of the Boreal Valley', 85), a('Sister Friede', 85), a('Bayle', 85, ['bayle the dread']), a('Rellana', 85), a('Midra', 85), a('Godskin Duo', 85), a('Crumbling Farum Azula', 85, ['farum azula']), a('Haligtree', 85), a('Siofra River', 85), a('Majula', 85), a('Firelink Shrine', 85),
          a('Fume Knight', 100), a('Manus', 100), a('Kalameet', 100), a('Bed of Chaos', 100), a('Pinwheel', 100), a('Capra Demon', 100), a('Gaping Dragon', 100), a('Lothric', 100, ['twin princes']), a('Yhorm', 100), a('Aldia', 100), a('Sen\'s Fortress', 100, ['sens fortress']), a('Ash Lake', 100), a('Subterranean Shunning-Grounds', 100), a('Sacred Relic Sword', 100), a('Giant-Crusher', 100),
        ],
      },
      {
        id: 'gm-stardew',
        prompt: 'Name a villager, crop, or festival in Stardew Valley',
        answers: [
          a('Abigail', 10), a('Sebastian', 10), a('Pierre', 10), a('Lewis', 10, ['mayor lewis']),
          a('Haley', 15), a('Shane', 15), a('Penny', 15), a('Ancient Fruit', 15), a('Starfruit', 15), a('Strawberry', 15), a('Pumpkin', 15),
          a('Leah', 30), a('Emily', 30), a('Linus', 30), a('Krobus', 30), a('Sam', 30), a('Alex', 30), a('Harvey', 30), a('Elliott', 30), a('Maru', 30), a('Robin', 30), a('Pam', 30), a('Cauliflower', 30), a('Melon', 30), a('Blueberry', 30), a('Cranberry', 30, ['cranberries']), a('Parsnip', 30),
          a('Junimo', 60), a('Willy', 60), a('Demetrius', 60), a('Marnie', 60), a('Clint', 60), a('Caroline', 60), a('Gus', 60), a('Evelyn', 60), a('George', 60), a('Jodi', 60), a('Kent', 60), a('Jas', 60), a('Vincent', 60), a('Egg Festival', 60), a('Flower Dance', 60), a('Luau', 60), a('Stardew Valley Fair', 60), a('Potato', 60), a('Corn', 60), a('Coffee Bean', 60), a('Tomato', 60),
          a('Wizard', 85, ['rasmodius']), a('Dwarf', 85), a('Sweet Gem Berry', 85), a("Spirit's Eve", 85, ['spirits eve']), a('Dance of the Moonlight Jellies', 85, ['moonlight jellies']), a('Feast of the Winter Star', 85, ['winter star']), a('Night Market', 85), a('Sandy', 85), a('Morris', 85), a('Joja', 85), a('Pineapple', 85), a('Rhubarb', 85), a('Kale', 85), a('Red Cabbage', 85), a('Artichoke', 85), a('Yam', 85),
          a('Qi', 100, ['mr qi']), a('Leo', 100), a('Ginger Island', 100), a('Calico Desert', 100), a('Desert Festival', 100), a('Trout Derby', 100), a('SquidFest', 100), a('Festival of Ice', 100), a('Professor Snail', 100), a('Birdie', 100), a('Governor', 100), a('Bouncer', 100), a('Taro Root', 100), a('Amaranth', 100), a('Bok Choy', 100), a('Hops', 100), a('Fairy Rose', 100),
        ],
      },
      {
        id: 'gm-brawl-stars',
        prompt: 'Name a Brawler in Brawl Stars',
        answers: [
          a('Shelly', 10), a('Colt', 10), a('Spike', 10), a('El Primo', 10), a('Edgar', 10),
          a('Mortis', 15), a('Leon', 15), a('Crow', 15), a('Nita', 15), a('Bull', 15), a('Brock', 15), a('Poco', 15),
          a('Jessie', 30), a('Dynamike', 30), a('Piper', 30), a('Fang', 30), a('Surge', 30), a('Sandy', 30), a('Bibi', 30), a('Bo', 30), a('Tick', 30), a('Barley', 30), a('Rosa', 30), a('Rico', 30), a('Darryl', 30), a('Penny', 30), a('Carl', 30), a('Jacky', 30), a('Frank', 30), a('Pam', 30), a('Bea', 30), a('Tara', 30), a('Gene', 30), a('Max', 30), a('Amber', 30), a('Kenji', 30),
          a('8-Bit', 60, ['8 bit']), a('Emz', 60), a('Stu', 60), a('Nani', 60), a('Grom', 60), a('Bonnie', 60), a('Gale', 60), a('Colette', 60), a('Buzz', 60), a('Griff', 60), a('Lou', 60), a('Squeak', 60), a('Meg', 60), a('Chester', 60), a('Cordelius', 60), a('Kit', 60), a('Melody', 60, ['melodie']), a('Angelo', 60), a('Lily', 60), a('Draco', 60), a('Berry', 60), a('Moe', 60), a('Juju', 60), a('Shade', 60),
          a('Byron', 85), a('Belle', 85), a('Sprout', 85), a('Otis', 85), a('Buster', 85), a('Gray', 85), a('Mandy', 85), a('Maisie', 85), a('Hank', 85), a('Charlie', 85), a('Mico', 85), a('Larry & Lawrie', 85, ['larry and lawrie']), a('Gus', 85), a('Sam', 85), a('Lola', 85), a('Eve', 85), a('Janet', 85), a('Mr. P', 85, ['mr p']),
          a('Ruffs', 100, ['colonel ruffs']), a('Ash', 100), a('Pearl', 100), a('Doug', 100), a('Clancy', 100), a('Willow', 100), a('R-T', 100, ['rt']), a('Chuck', 100), a('Meeple', 100), a('Ollie', 100), a('Finx', 100), a('Lumi', 100),
        ],
      },
      {
        id: 'gm-clash',
        prompt: 'Name a troop, spell, or card in Clash Royale / Clash of Clans',
        answers: [
          a('Hog Rider', 10), a('P.E.K.K.A', 10, ['pekka']), a('Mega Knight', 10), a('Barbarian', 10, ['barbarians']), a('Giant', 10),
          a('Wizard', 15), a('Dragon', 15, ['baby dragon', 'electro dragon']), a('Archer', 15, ['archers', 'archer queen']), a('Goblin', 15, ['goblins']), a('Skeleton', 15, ['skeletons', 'skeleton army', 'larry']), a('Knight', 15), a('Fireball', 15),
          a('Goblin Barrel', 30), a('Balloon', 30), a('Golem', 30), a('Zap', 30), a('Valkyrie', 30), a('Miner', 30), a('Electro Wizard', 30, ['e wiz']), a('Princess', 30), a('The Log', 30, ['log']), a('Arrows', 30), a('Mini P.E.K.K.A', 30, ['mini pekka']), a('Witch', 30), a('Prince', 30), a('Minions', 30, ['minion horde']), a('Wall Breaker', 30, ['wall breakers']), a('Healer', 30),
          a('Lumberjack', 60), a('Sparky', 60), a('X-Bow', 60, ['xbow']), a('Lava Hound', 60), a('Musketeer', 60), a('Ice Wizard', 60), a('Bandit', 60), a('Royal Giant', 60), a('Royal Ghost', 60), a('Ram Rider', 60), a('Inferno Dragon', 60), a('Dark Prince', 60), a('Executioner', 60), a('Magic Archer', 60), a('Rocket', 60), a('Lightning', 60), a('Freeze', 60), a('Poison', 60), a('Rage', 60), a('Graveyard', 60), a('Tornado', 60), a('Barbarian King', 60), a('Grand Warden', 60), a('Royal Champion', 60),
          a('Fisherman', 85), a('Monk', 85), a('Bowler', 85), a('Mother Witch', 85), a('Zappies', 85), a('Electro Giant', 85), a('Skeleton King', 85), a('Golden Knight', 85), a('Mighty Miner', 85), a('Little Prince', 85), a('Phoenix', 85), a('Night Witch', 85), a('Yeti', 85), a('Root Rider', 85), a('Ice Golem', 85), a('Elixir Golem', 85), a('Cannon Cart', 85), a('Flying Machine', 85), a('Hunter', 85),
          a('Heal Spirit', 100), a('Ice Spirit', 100), a('Fire Spirit', 100), a('Electro Spirit', 100), a('Goblin Machine', 100), a('Goblin Curse', 100), a('Void', 100), a('Battle Healer', 100), a('Elixir Collector', 100, ['pump']), a('Clone', 100), a('Mirror', 100), a('Royal Recruits', 100), a('Barbarian Hut', 100), a('Headhunter', 100), a('Apprentice Warden', 100), a('Druid', 100),
        ],
      },
      {
        id: 'gm-hero-shooters',
        prompt: 'Name an Agent in Valorant or Hero in Overwatch',
        answers: [
          a('Jett', 10), a('Tracer', 10), a('Genji', 10), a('Reyna', 10), a('Mercy', 10),
          a('Sage', 15), a('Omen', 15), a('D.Va', 15, ['dva']), a('Phoenix', 15), a('Reaper', 15), a('Widowmaker', 15),
          a('Sova', 30), a('Kiriko', 30), a('Cypher', 30), a('Viper', 30), a('Killjoy', 30), a('Ana', 30), a('Reinhardt', 30), a('Soldier: 76', 30, ['soldier 76']), a('Cassidy', 30, ['mccree']), a('Hanzo', 30), a('Chamber', 30), a('Raze', 30), a('Yoru', 30), a('Neon', 30), a('Clove', 30),
          a('Brimstone', 60), a('Breach', 60), a('Zenyatta', 60), a('Lucio', 60), a('Moira', 60), a('Ashe', 60), a('Bastion', 60), a('Roadhog', 60), a('Winston', 60), a('Doomfist', 60), a('Sombra', 60), a('Mei', 60), a('Junkrat', 60), a('Pharah', 60), a('Skye', 60), a('Gekko', 60), a('Fade', 60), a('Iso', 60), a('Kayo', 60, ['kay o']),
          a('Ramattra', 85), a('Astra', 85), a('Harbor', 85), a('Deadlock', 85), a('Vyse', 85), a('Tejo', 85), a('Junker Queen', 85), a('Sojourn', 85), a('Brigitte', 85), a('Baptiste', 85), a('Sigma', 85), a('Orisa', 85), a('Zarya', 85), a('Wrecking Ball', 85, ['hammond']), a('Echo', 85), a('Symmetra', 85), a('Torbjorn', 85),
          a('Illari', 100), a('Venture', 100), a('Juno', 100), a('Mauga', 100), a('Lifeweaver', 100), a('Hazard', 100), a('Waylay', 100),
        ],
      },
      {
        id: 'gm-fighting-games',
        prompt: 'Name a Street Fighter, Mortal Kombat, or Tekken fighter',
        answers: [
          a('Ryu', 10), a('Scorpion', 10), a('Sub-Zero', 10, ['sub zero']), a('Chun-Li', 10, ['chun li']),
          a('Ken', 15), a('Kazuya', 15, ['kazuya mishima']), a('Liu Kang', 15), a('Johnny Cage', 15), a('Raiden', 15),
          a('Guile', 30), a('Jin Kazama', 30, ['jin']), a('King', 30), a('Akuma', 30), a('M. Bison', 30, ['bison']), a('Kitana', 30), a('Mileena', 30), a('Heihachi', 30, ['heihachi mishima']), a('Cammy', 30), a('Sonya Blade', 30, ['sonya']), a('Kung Lao', 30), a('Jax', 30), a('Luke', 30),
          a('Yoshimitsu', 60), a('Dhalsim', 60), a('Blanka', 60), a('Zangief', 60), a('E. Honda', 60, ['honda']), a('Sagat', 60), a('Vega', 60), a('Balrog', 60), a('Juri', 60), a('Rashid', 60), a('Baraka', 60), a('Kano', 60), a('Reptile', 60), a('Shang Tsung', 60), a('Shao Kahn', 60), a('Noob Saibot', 60), a('Kenshi', 60), a('Paul Phoenix', 60, ['paul']), a('Marshall Law', 60, ['law']), a('Nina Williams', 60, ['nina']), a('Hwoarang', 60), a('Xiaoyu', 60),
          a('Kuma', 85), a('Panda', 85), a('Steve Fox', 85), a('Bryan Fury', 85), a('Eddy Gordo', 85, ['eddy']), a('Alisa', 85), a('Lili', 85), a('Asuka', 85), a('Reina', 85), a('Victor', 85), a('Jack-8', 85, ['jack']), a('Sakura', 85), a('Ibuki', 85), a('Dan Hibiki', 85, ['dan']), a('Cody', 85), a('Marisa', 85), a('Manon', 85), a('JP', 85), a('Geras', 85), a('Jade', 85), a('Scarlet', 85, ['skarlet']), a('Smoke', 85), a('Ermac', 85),
          a('Q', 100), a('Twelve', 100), a('Necro', 100), a('Oro', 100), a('Elena', 100), a('Mokujin', 100), a('Gon', 100), a('Dr. Bosconovitch', 100), a('Kotal Kahn', 100), a('D\'Vorah', 100, ['dvorah']), a('Ferra/Torr', 100), a('Meat', 100), a('Mokap', 100), a('Bo\' Rai Cho', 100, ['bo rai cho']), a('Hsu Hao', 100), a('Drahmin', 100),
        ],
      },
      {
        id: 'gm-weapons',
        prompt: 'Name an iconic weapon from any video game',
        answers: [
          a('Master Sword', 10), a('Diamond Sword', 10), a('Energy Sword', 10), a('Portal Gun', 10),
          a('Gravity Gun', 15), a('Keyblade', 15, ['kingdom key']), a('Buster Sword', 15), a('Leviathan Axe', 15), a('Blades of Chaos', 15), a('Netherite Sword', 15),
          a('Crowbar', 30), a('BFG 9000', 30, ['bfg']), a('Hidden Blade', 30), a('Lancer', 30), a('Needler', 30), a('Ray Gun', 30), a('Zenith', 30), a('Moonlight Greatsword', 30), a('Rivers of Blood', 30), a('Aegis', 30), a('Gunblade', 30),
          a('Fat Man', 60), a('Mantis Blades', 60), a('Frostmourne', 60), a('Super Shotgun', 60), a('Crucible', 60), a('Yamato', 60), a('Rebellion', 60), a('Red Queen', 60), a('Eyelander', 60), a('Medi Gun', 60), a('AWP', 60), a('Golden Gun', 60), a('Gjallarhorn', 60), a('Thorn', 60), a('Omni-Tool', 60), a('Wabbajack', 60), a('Mehrunes\' Razor', 60), a('Blade of Olympus', 60), a('Draupnir Spear', 60), a('RYNO', 60),
          a('Monado', 85), a('Terra Blade', 85), a('Vampire Killer', 85), a('Plasma Cutter', 85), a('Railgun', 85), a('Cerebral Bore', 85), a('Dubstep Gun', 85), a('Sheepinator', 85), a('Masamune', 85), a('Brotherhood', 85), a('Soul Edge', 85), a('Soul Calibur', 85), a('Saw Cleaver', 85), a('Sacred Relic Sword', 85),
          a('Crissaegrim', 100), a('Excalipoor', 100), a('Thunderfury', 100), a('Skippy', 100), a('Finger Gun', 100), a('Land Shark Gun', 100), a('Mr. Toots', 100), a('Fierce Deity Sword', 100), a('Kain\'s Lance', 100), a('Morph-O-Ray', 100),
        ],
      },
      {
        id: 'gm-pokemon-starters',
        prompt: 'Name a Pokémon starter (any generation or evolution)',
        answers: [
          a('Charmander', 10, ['charizard', 'charmeleon']), a('Bulbasaur', 10, ['venusaur', 'ivysaur']), a('Squirtle', 10, ['blastoise', 'wartortle']), a('Pikachu', 10, ['raichu']),
          a('Eevee', 15), a('Mudkip', 15, ['swampert']), a('Torchic', 15, ['blaziken']), a('Treecko', 15, ['sceptile']), a('Greninja', 15, ['froakie']),
          a('Cyndaquil', 30, ['typhlosion']), a('Totodile', 30, ['feraligatr']), a('Chikorita', 30, ['meganium']), a('Piplup', 30, ['empoleon']), a('Chimchar', 30, ['infernape']), a('Turtwig', 30, ['torterra']), a('Rowlet', 30, ['decidueye']), a('Scorbunny', 30, ['cinderace']), a('Sprigatito', 30, ['meowscarada']),
          a('Snivy', 60, ['serperior']), a('Tepig', 60, ['emboar']), a('Oshawott', 60, ['samurott']), a('Chespin', 60, ['chesnaught']), a('Fennekin', 60, ['delphox']), a('Litten', 60, ['incineroar']), a('Popplio', 60, ['primarina']), a('Grookey', 60, ['rillaboom']), a('Sobble', 60, ['inteleon']), a('Fuecoco', 60, ['skeledirge']), a('Quaxly', 60, ['quaquaval']),
          a('Grovyle', 85), a('Marshtomp', 85), a('Combusken', 85), a('Frogadier', 85), a('Dartrix', 85), a('Braixen', 85), a('Torracat', 85), a('Dewott', 85), a('Quilava', 85), a('Croconaw', 85),
          a('Bayleef', 100), a('Monferno', 100), a('Prinplup', 100), a('Grotle', 100), a('Servine', 100), a('Pignite', 100), a('Quilladin', 100), a('Brionne', 100), a('Floragato', 100), a('Crocalor', 100), a('Quaxwell', 100),
        ],
      },
      {
        id: 'gm-mario-characters',
        prompt: 'Name a character or enemy from the Super Mario universe',
        answers: [
          a('Mario', 10), a('Luigi', 10), a('Peach', 10, ['princess peach']), a('Bowser', 10),
          a('Yoshi', 15), a('Toad', 15), a('Wario', 15), a('Waluigi', 15), a('Donkey Kong', 15), a('Goomba', 15),
          a('Koopa Troopa', 30, ['koopa']), a('Daisy', 30), a('Rosalina', 30), a('Bowser Jr.', 30, ['bowser jr']), a('Shy Guy', 30), a('Boo', 30, ['king boo']), a('Toadette', 30), a('Dry Bones', 30),
          a('Kamek', 60), a('Piranha Plant', 60, ['petey piranha']), a('Chain Chomp', 60), a('Thwomp', 60), a('Bob-omb', 60, ['bob omb']), a('Birdo', 60), a('Pauline', 60), a('Nabbit', 60), a('Lakitu', 60), a('Wiggler', 60),
          a('Geno', 85), a('Mallow', 85), a('Fawful', 85), a('Cappy', 85), a('Luma', 85), a('Professor E. Gadd', 85, ['e gadd']), a('Toadsworth', 85), a('Bullet Bill', 85), a('Blooper', 85), a('Cheep Cheep', 85),
          a('Dimentio', 100), a('Count Bleck', 100), a('Vivian', 100), a('Antasma', 100), a('King Bob-omb', 100), a('Wart', 100), a('Tatanga', 100), a('Mouser', 100), a('Spiny', 100), a('Buzzy Beetle', 100),
        ],
      },
      {
        id: 'gm-portal-halflife',
        prompt: 'Name a character, device, or location from Portal or Half-Life',
        answers: [
          a('GLaDOS', 10), a('Wheatley', 10), a('Chell', 10), a('Gordon Freeman', 10),
          a('Alyx Vance', 15, ['alyx']), a('G-Man', 15, ['gman']), a('Aperture Science', 15), a('Black Mesa', 15), a('Companion Cube', 15, ['weighted companion cube']),
          a('Portal Gun', 30), a('Crowbar', 30), a('Gravity Gun', 30), a('Headcrab', 30), a('Turret', 30, ['sentry turret']), a('Cake', 30, ['the cake is a lie']), a('City 17', 30),
          a('Cave Johnson', 60), a('Caroline', 60), a('Atlas', 60), a('P-Body', 60, ['pbody']), a('Eli Vance', 60), a('Barney Calhoun', 60), a('Dr. Kleiner', 60), a('Combine', 60), a('Vortigaunt', 60), a('Strider', 60),
          a('Space Core', 85), a('Fact Core', 85), a('Rick', 85, ['adventure core']), a('Long Fall Boots', 85), a('HEV Suit', 85), a('Dog', 85), a('Father Grigori', 85), a('Ravenholm', 85), a('Xen', 85),
          a('Borealis', 100), a('Doug Rattmann', 100, ['ratman']), a('Judith Mossman', 100), a('Wallace Breen', 100, ['dr breen']), a('Antlion', 100), a('Barnacle', 100), a('Ichthyosaur', 100), a('Hoopy the Hoop', 100),
        ],
      },
      {
        id: 'gm-gta',
        prompt: 'Name a protagonist, city, or game in Grand Theft Auto / Red Dead',
        answers: [
          a('CJ', 10, ['carl johnson']), a('Michael De Santa', 10, ['michael']), a('Franklin Clinton', 10, ['franklin']), a('Trevor Philips', 10, ['trevor']),
          a('Arthur Morgan', 15), a('John Marston', 15), a('Los Santos', 15), a('Vice City', 15), a('Liberty City', 15), a('Niko Bellic', 15),
          a('Dutch van der Linde', 30, ['dutch']), a('Tommy Vercetti', 30), a('Lucia', 30), a('Jason', 30), a('San Andreas', 30), a('Grove Street', 30), a('Micah Bell', 30, ['micah']), a('Sadie Adler', 30),
          a('Big Smoke', 60), a('Ryder', 60), a('Sweet', 60), a('Lester Crest', 60, ['lester']), a('Lamar Davis', 60, ['lamar']), a('Hosea Matthews', 60), a('Charles Smith', 60), a('Valentine', 60), a('Saint Denis', 60),
          a('Claude', 85), a('Luis Lopez', 85), a('Johnny Klebitz', 85), a('Roman Bellic', 85), a('Brucie Kibbutz', 85), a('Blackwater', 85), a('Rhodes', 85), a('Strawberry', 85), a('Guarma', 85),
          a('Toni Cipriani', 100), a('Victor Vance', 100), a('Huang Lee', 100), a('Cesar Vialpando', 100), a('Uncle', 100), a('Javier Escuella', 100), a('Bill Williamson', 100), a('Armadillo', 100), a('Tumbleweed', 100),
        ],
      },
      {
        id: 'gm-god-of-war',
        prompt: 'Name a character, realm, or boss in God of War',
        answers: [
          a('Kratos', 10), a('Atreus', 10, ['loki']), a('Zeus', 10), a('Odin', 10),
          a('Thor', 15), a('Freya', 15), a('Mimir', 15), a('Baldur', 15), a('Midgard', 15),
          a('Brok', 30), a('Sindri', 30), a('Tyr', 30), a('Asgard', 30), a('Valhalla', 30), a('Ares', 30), a('Poseidon', 30), a('Hades', 30), a('Heimdall', 30),
          a('Helios', 60), a('Hermes', 60), a('Hercules', 60), a('Cronos', 60), a('Gaia', 60), a('Athena', 60), a('Alfheim', 60), a('Muspelheim', 60), a('Niflheim', 60), a('Helheim', 60), a('Svartalfheim', 60), a('Vanaheim', 60), a('Jotunheim', 60),
          a('Sigrun', 85), a('Gna', 85), a('Faye', 85, ['laufey']), a('Angrboda', 85), a('Fenrir', 85), a('Jormungandr', 85, ['world serpent']), a('Modi', 85), a('Magni', 85), a('Pandora', 85),
          a('Calliope', 100), a('Deimos', 100), a('Hephaestus', 100), a('King Hrolf Kraki', 100), a('Ratatoskr', 100), a('Surtr', 100), a('Chaurli', 100), a('Hraezlyr', 100),
        ],
      },
      {
        id: 'gm-splatoon',
        prompt: 'Name a character, weapon, or mode in Splatoon',
        answers: [
          a('Inkling', 10), a('Octoling', 10), a('Callie', 10), a('Marie', 10),
          a('Pearl', 15), a('Marina', 15), a('Splattershot', 15), a('Turf War', 15), a('Salmon Run', 15),
          a('Shiver', 30), a('Frye', 30), a('Big Man', 30), a('Splat Roller', 30, ['roller']), a('Splat Charger', 30, ['charger']), a('Slosher', 30), a('Splat Dualies', 30, ['dualies']), a('DJ Octavio', 30), a('Captain Cuttlefish', 30),
          a('Splatana', 60), a('Stringer', 60, ['tri-stringer']), a('Splatling', 60), a('Inkbrush', 60), a('Blaster', 60), a('Brella', 60), a('Splatfest', 60), a('Tower Control', 60), a('Rainmaker', 60), a('Splat Zones', 60), a('Clam Blitz', 60),
          a('Agent 3', 85), a('Agent 4', 85), a('Agent 8', 85), a('Judd', 85), a('Li\'l Judd', 85), a('Mr. Grizz', 85), a('Tartar', 85, ['commander tartar']), a('Smallfry', 85), a('Acht', 85, ['dedf1sh']),
          a('Booyah Bomb', 100), a('Trizooka', 100), a('Inkjet', 100), a('Ultra Stamp', 100), a('Crab Tank', 100), a('Splashdown', 100), a('Cohozuna', 100), a('Horrorboros', 100), a('Megalodontia', 100),
        ],
      },
      {
        id: 'gm-animal-crossing',
        prompt: 'Name a villager or special character in Animal Crossing',
        answers: [
          a('Tom Nook', 10), a('Isabelle', 10), a('K.K. Slider', 10, ['kk slider']), a('Blathers', 10),
          a('Raymond', 15), a('Ankha', 15), a('Timmy & Tommy', 15, ['timmy', 'tommy']), a('Celeste', 15), a('Marshal', 15),
          a('Bob', 30), a('Audie', 30), a('Sherb', 30), a('Judy', 30), a('Coco', 30), a('Stitches', 30), a('Mable', 30, ['mabel']), a('Sable', 30), a('Brewster', 30), a('Redd', 30, ['crazy redd']),
          a('Lucky', 60), a('Merengue', 60), a('Molly', 60), a('Fauna', 60), a('Beau', 60), a('Apollo', 60), a('Shino', 60), a('Sasha', 60), a('Kapp\'n', 60, ['kappn']), a('Gulliver', 60), a('Saharah', 60), a('Wisp', 60), a('Rover', 60),
          a('Mr. Resetti', 85, ['resetti']), a('Tortimer', 85), a('Pelly', 85), a('Phyllis', 85), a('Orville', 85), a('Wilbur', 85), a('Flick', 85), a('C.J.', 85, ['cj']), a('Daisy Mae', 85), a('Kicks', 85), a('Label', 85),
          a('Zucker', 100), a('Octavian', 100), a('Dom', 100), a('Roald', 100), a('Tangy', 100), a('Lolly', 100), a('Goldie', 100), a('Rosie', 100), a('Pascal', 100), a('Harriet', 100), a('Pietro', 100),
        ],
      },
      {
        id: 'gm-kirby',
        prompt: 'Name a character, boss, or Copy Ability in Kirby',
        answers: [
          a('Kirby', 10), a('King Dedede', 10, ['dedede']), a('Meta Knight', 10), a('Waddle Dee', 10, ['bandana waddle dee']),
          a('Sword', 15), a('Fire', 15), a('Ice', 15), a('Hammer', 15), a('Cutter', 15), a('Beam', 15),
          a('Magolor', 30), a('Marx', 30), a('Elfilin', 30), a('Whispy Woods', 30), a('Kracko', 30), a('Sleep', 30), a('Bomb', 30), a('Fighter', 30), a('Stone', 30),
          a('Taranza', 60), a('Susie', 60), a('Galacta Knight', 60), a('Morpho Knight', 60), a('Adeleine', 60), a('Ribbon', 60), a('Rick', 60), a('Kine', 60), a('Coo', 60), a('Tornado', 60), a('Spark', 60), a('Plasma', 60), a('Ninja', 60),
          a('Zero', 85, ['zero two', '02']), a('Dark Matter', 85), a('Void Termina', 85), a('Star Dream', 85), a('Queen Sectonia', 85), a('Fecto Elfilis', 85), a('Daroach', 85), a('Prince Fluff', 85), a('UFO', 85), a('Mirror', 85),
          a('Marx Soul', 100), a('Drawcia', 100), a('Necrodeus', 100), a('Haltmann', 100), a('Francisca', 100), a('Flamberge', 100), a('Zan Partizanne', 100), a('Hyness', 100), a('Gooey', 100), a('Chef Kawasaki', 100),
        ],
      },
      {
        id: 'gm-genshin-hsr',
        prompt: 'Name a character or region from Genshin Impact or Honkai: Star Rail',
        answers: [
          a('Paimon', 10), a('Traveler', 10, ['aether', 'lumine']), a('Raiden Shogun', 10, ['ei']), a('Zhongli', 10),
          a('Furina', 15), a('Hu Tao', 15), a('Venti', 15), a('Nahida', 15), a('Kafka', 15), a('Trailblazer', 15, ['stelle', 'caelus']),
          a('Acheron', 30), a('Firefly', 30), a('Dan Heng', 30), a('March 7th', 30), a('Mondstadt', 30), a('Liyue', 30), a('Inazuma', 30), a('Sumeru', 30), a('Fontaine', 30), a('Natlan', 30), a('Mavuika', 30), a('Neuvillette', 30),
          a('Kazuha', 60), a('Xiao', 60), a('Ganyu', 60), a('Ayaka', 60), a('Wanderer', 60, ['scaramouche']), a('Arlecchino', 60), a('Tartaglia', 60, ['childe']), a('Blade', 60), a('Jingliu', 60), a('Silver Wolf', 60), a('Aventurine', 60), a('Sunday', 60), a('Robin', 60), a('Penacony', 60), a('Belobog', 60),
          a('Clorinde', 85), a('Navia', 85), a('Alhaitham', 85), a('Yelan', 85), a('Bennett', 85), a('Fischl', 85), a('Diluc', 85), a('Feixiao', 85), a('Boothill', 85), a('Herta', 85), a('Black Swan', 85), a('Ruan Mei', 85), a('Xianzhou Luofu', 85),
          a('Snezhnaya', 100), a('Khaenri\'ah', 100), a('Capitano', 100), a('Dottore', 100), a('Columbina', 100), a('Dainsleif', 100), a('Pom-Pom', 100), a('Dr. Ratio', 100), a('Topaz', 100), a('Amphoreus', 100),
        ],
      },
      {
        id: 'gm-sports-racing',
        prompt: 'Name a famous sports or racing video game franchise',
        answers: [
          a('Mario Kart', 10), a('Rocket League', 10), a('FIFA', 10, ['ea fc', 'ea sports fc']), a('NBA 2K', 10, ['2k']),
          a('Madden NFL', 15, ['madden']), a('Wii Sports', 15), a('Forza Horizon', 15, ['forza']), a('Gran Turismo', 15), a('Need for Speed', 15, ['nfs']),
          a('MLB The Show', 30), a('WWE 2K', 30), a('Tony Hawk\'s Pro Skater', 30, ['tony hawk', 'thps']), a('F1', 30, ['f1 24']), a('NHL', 30), a('College Football', 30, ['ncaa football']), a('Wii Sports Resort', 30),
          a('Burnout', 60, ['burnout paradise']), a('Mario Tennis', 60), a('Mario Golf', 60), a('UFC', 60), a('PGA Tour', 60), a('Trackmania', 60), a('Sonic Racing', 60), a('Crash Team Racing', 60, ['ctr']),
          a('Midnight Club', 85), a('SSX', 85, ['ssx tricky']), a('NBA Street', 85), a('NFL Street', 85), a('Punch-Out!!', 85, ['punch out']), a('F-Zero', 85), a('Wipeout', 85), a('Ridge Racer', 85), a('Dirt Rally', 85, ['dirt']),
          a('Assetto Corsa', 100), a('iRacing', 100), a('Mario Strikers', 100), a('Backyard Baseball', 100), a('Fight Night', 100), a('Tecmo Bowl', 100), a('OutRun', 100), a('Daytona USA', 100), a('Windjammers', 100),
        ],
      },
    ],
  },
];

export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/['’`]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripArticleAndPlural(text: string): string[] {
  const results = new Set<string>([text]);
  const withoutArticle = text.replace(/^(the|a|an)\s+/, '');
  results.add(withoutArticle);

  const candidates = [text, withoutArticle];
  for (const c of candidates) {
    if (c.endsWith('ies') && c.length > 4) {
      results.add(c.slice(0, -3) + 'y');
    }
    if (c.endsWith('es') && c.length > 3) {
      results.add(c.slice(0, -2));
    }
    if (c.endsWith('s') && c.length > 3) {
      results.add(c.slice(0, -1));
    }
  }
  return Array.from(results);
}

function phoneticCollapse(text: string): string {
  return text
    .replace(/ph/g, 'f')
    .replace(/ck/g, 'k')
    .replace(/qu/g, 'kw')
    .replace(/(.)\1+/g, '$1');
}

function isPermutation(aStr: string, bStr: string): boolean {
  if (aStr.length !== bStr.length) return false;
  return aStr.split('').sort().join('') === bStr.split('').sort().join('');
}

function damerauLevenshtein(aStr: string, bStr: string): number {
  const m = aStr.length;
  const n = bStr.length;
  if (Math.abs(m - n) > 3) return 99;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = aStr[i - 1] === bStr[j - 1] ? 0 : 1;
      let best = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && aStr[i - 1] === bStr[j - 2] && aStr[i - 2] === bStr[j - 1]) {
        best = Math.min(best, dp[i - 2][j - 2] + 1);
      }
      dp[i][j] = best;
    }
  }
  return dp[m][n];
}

const FILLER_WORDS = new Set(['the', 'of', 'and', 'a', 'an', 'in', 'on', 'at', 'to', 'for']);

function stripFillerWords(text: string): string[] {
  return text
    .split(' ')
    .filter((w) => w.length > 0 && !FILLER_WORDS.has(w));
}

export interface KrillionMatchResult {
  matched: boolean;
  entry?: KrillionAnswerEntry;
  tierInfo?: KrillionTierInfo;
  autoCorrected?: boolean;
}

export function matchKrillionAnswer(prompt: KrillionPrompt, userInput: string): KrillionMatchResult {
  const normalizedInput = normalizeText(userInput);
  if (!normalizedInput) return { matched: false };

  const inputVariants = stripArticleAndPlural(normalizedInput);
  const inputSpaceless = normalizedInput.replace(/\s+/g, '');
  const inputPhonetic = phoneticCollapse(normalizedInput).replace(/\s+/g, '');

  // Pass 1: Exact normalized match (including plural/article variants)
  for (const entry of prompt.answers) {
    const allTargets = [entry.answer, ...(entry.aliases || [])];
    for (const target of allTargets) {
      const normTarget = normalizeText(target);
      const targetVariants = stripArticleAndPlural(normTarget);
      for (const iv of inputVariants) {
        if (targetVariants.includes(iv)) {
          return {
            matched: true,
            entry,
            tierInfo: KRILLION_TIERS[entry.tier],
            autoCorrected: false,
          };
        }
      }
    }
  }

  // Pass 2: Spaceless exact match (e.g. "enderdragon" -> "Ender Dragon", "huggywuggy" -> "Huggy Wuggy")
  for (const entry of prompt.answers) {
    const allTargets = [entry.answer, ...(entry.aliases || [])];
    for (const target of allTargets) {
      const normTarget = normalizeText(target);
      const targetVariants = stripArticleAndPlural(normTarget);
      for (const tv of targetVariants) {
        const tvSpaceless = tv.replace(/\s+/g, '');
        if (tvSpaceless.length >= 4 && tvSpaceless === inputSpaceless) {
          return {
            matched: true,
            entry,
            tierInfo: KRILLION_TIERS[entry.tier],
            autoCorrected: true,
          };
        }
      }
    }
  }

  // Pass 3: Phonetic + double-letter collapse match (e.g. "peperoni", "brocoli", "fantom", "mozarela")
  if (inputPhonetic.length >= 4) {
    for (const entry of prompt.answers) {
      const allTargets = [entry.answer, ...(entry.aliases || [])];
      for (const target of allTargets) {
        const normTarget = normalizeText(target);
        for (const tv of stripArticleAndPlural(normTarget)) {
          const targetPhonetic = phoneticCollapse(tv).replace(/\s+/g, '');
          if (targetPhonetic.length >= 4 && targetPhonetic === inputPhonetic) {
            return {
              matched: true,
              entry,
              tierInfo: KRILLION_TIERS[entry.tier],
              autoCorrected: true,
            };
          }
        }
      }
    }
  }

  // Pass 4: Best Damerau-Levenshtein auto-correct (handles swaps, typos, missing/extra letters)
  let bestFuzzy: { entry: KrillionAnswerEntry; dist: number; ratio: number } | null = null;
  for (const entry of prompt.answers) {
    const allTargets = [entry.answer, ...(entry.aliases || [])];
    for (const target of allTargets) {
      const normTarget = normalizeText(target);
      const targetSpaceless = normTarget.replace(/\s+/g, '');
      const targetPhonetic = phoneticCollapse(normTarget).replace(/\s+/g, '');

      const pairs: [string, string][] = [
        [normalizedInput, normTarget],
        [inputSpaceless, targetSpaceless],
        [inputPhonetic, targetPhonetic],
      ];

      for (const [aStr, bStr] of pairs) {
        if (bStr.length < 4 || aStr.length < 3) continue;
        const maxLen = Math.max(aStr.length, bStr.length);
        const dist = damerauLevenshtein(aStr, bStr);

        let allowed = 0;
        if (bStr.length === 4) {
          // Only allow 4-letter auto-correct for adjacent swap or same-letter transposition (e.g., zues -> zeus)
          allowed = dist === 1 && (isPermutation(aStr, bStr) || aStr[0] === bStr[0]) ? 1 : 0;
        } else if (bStr.length <= 6) {
          allowed = 1;
        } else if (bStr.length <= 9) {
          allowed = aStr[0] === bStr[0] ? 2 : 1;
        } else if (bStr.length <= 13) {
          allowed = 2;
        } else {
          allowed = aStr[0] === bStr[0] ? 3 : 2;
        }

        if (dist <= allowed) {
          const ratio = dist / maxLen;
          if (!bestFuzzy || dist < bestFuzzy.dist || (dist === bestFuzzy.dist && ratio < bestFuzzy.ratio)) {
            bestFuzzy = { entry, dist, ratio };
          }
        }
      }
    }
  }

  if (bestFuzzy) {
    return {
      matched: true,
      entry: bestFuzzy.entry,
      tierInfo: KRILLION_TIERS[bestFuzzy.entry.tier],
      autoCorrected: true,
    };
  }

  // Pass 5: Token-by-token fuzzy match ignoring filler words (e.g. "withered skelton", "spidr man into spiderverse")
  const inputCleanTokens = stripFillerWords(normalizedInput);
  if (inputCleanTokens.length >= 2) {
    for (const entry of prompt.answers) {
      const allTargets = [entry.answer, ...(entry.aliases || [])];
      for (const target of allTargets) {
        const targetCleanTokens = stripFillerWords(normalizeText(target));
        if (targetCleanTokens.length !== inputCleanTokens.length) continue;
        let allTokensClose = true;
        for (let i = 0; i < targetCleanTokens.length; i++) {
          const it = inputCleanTokens[i];
          const tt = targetCleanTokens[i];
          if (it === tt) continue;
          const maxTokenErr = tt.length >= 7 ? 2 : tt.length >= 4 ? 1 : 0;
          if (damerauLevenshtein(it, tt) > maxTokenErr) {
            allTokensClose = false;
            break;
          }
        }
        if (allTokensClose) {
          return {
            matched: true,
            entry,
            tierInfo: KRILLION_TIERS[entry.tier],
            autoCorrected: true,
          };
        }
      }
    }
  }

  // Pass 6: Whole-word phrase containment when player adds extra descriptive words (e.g. "enchanted diamond pickaxe")
  const rawInputTokens = normalizedInput.split(' ').filter(Boolean);
  if (rawInputTokens.length >= 2) {
    let bestSubset: { entry: KrillionAnswerEntry; tokenCount: number; charLen: number } | null = null;
    for (const entry of prompt.answers) {
      const allTargets = [entry.answer, ...(entry.aliases || [])];
      for (const target of allTargets) {
        const normTarget = normalizeText(target);
        if (normTarget.length < 4) continue;
        const targetTokens = normTarget.split(' ').filter(Boolean);
        if (targetTokens.length === 0 || targetTokens.length > rawInputTokens.length) continue;
        // Check contiguous subsequence in rawInputTokens (or variant-stripped final token)
        for (let start = 0; start <= rawInputTokens.length - targetTokens.length; start++) {
          let matchesSlice = true;
          for (let j = 0; j < targetTokens.length; j++) {
            const sliceVariants = stripArticleAndPlural(rawInputTokens[start + j]);
            if (!sliceVariants.includes(targetTokens[j])) {
              matchesSlice = false;
              break;
            }
          }
          if (matchesSlice) {
            if (
              !bestSubset ||
              targetTokens.length > bestSubset.tokenCount ||
              (targetTokens.length === bestSubset.tokenCount && normTarget.length > bestSubset.charLen)
            ) {
              bestSubset = { entry, tokenCount: targetTokens.length, charLen: normTarget.length };
            }
          }
        }
      }
    }
    if (bestSubset) {
      return {
        matched: true,
        entry: bestSubset.entry,
        tierInfo: KRILLION_TIERS[bestSubset.entry.tier],
        autoCorrected: true,
      };
    }
  }

  return { matched: false };
}

function getSecureRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    const buf = new Uint32Array(1);
    window.crypto.getRandomValues(buf);
    return buf[0] % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

export function shufflePrompts(prompts: KrillionPrompt[], recentIds: string[] = []): KrillionPrompt[] {
  const recentSet = new Set(recentIds);
  const fresh = prompts.filter((p) => !recentSet.has(p.id));
  const seenRecently = prompts.filter((p) => recentSet.has(p.id));

  const fisherYates = (arr: KrillionPrompt[]) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = getSecureRandomInt(i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  return [...fisherYates(fresh), ...fisherYates(seenRecently)];
}
