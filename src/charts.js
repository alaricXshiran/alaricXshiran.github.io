// The "How it works" diagram for each project, drawn on the page by Blueprint.jsx.
// Each key matches a chart file in public/charts (the same diagram as a picture).
// A section has a title and either `row` (boxes side by side) or `steps` (in order).
// `hub` is the wide box the row connects to, and `note` is a line of text below.
export const charts = {
  "custom-shop-system": {
    summary: "A pharmaceutical distributor sells to pharmacies, with field agents in between",
    sections: [
      {
        title: "Who uses it",
        row: [
          { tone: "blue", name: "Pharmacy", lines: ["Phone app", "Orders, balance, returns"] },
          { tone: "teal", name: "Field agent", lines: ["Same phone app", "Orders, delivers, takes cash"] },
          { tone: "purple", name: "Distributor", lines: ["Web admin panel", "Controls everything"] },
        ],
        hub: { tone: "gray", name: "One backend and one database", lines: ["Checks who you are, then records stock, orders, money and notifications"] }
      },
      {
        title: "What happens to an order",
        steps: [
          { tone: "blue", name: "Placed", lines: ["By pharmacy or agent", "Stock is reserved, earliest expiry first"] },
          { tone: "purple", name: "Confirmed", lines: ["By the distributor", "Invoice is created and can be emailed"] },
          { tone: "teal", name: "Delivered", lines: ["By agent, QR optional", "Stock goes down, pharmacy owes more"] },
          { tone: "green", name: "Paid", lines: ["Then or later", "Debt goes down, receipt is created"] },
        ],
        note: "If an order is rejected, cancelled or expires before delivery, its reserved stock is released."
      },
      {
        title: "What else it keeps track of",
        row: [
          { tone: "coral", name: "Returns", lines: ["Pharmacy or agent asks", "Distributor approves or rejects", "Credited on collection"] },
          { tone: "amber", name: "Agent cash", lines: ["Agent collects from pharmacies", "Hands the cash over", "Distributor records it"] },
          { tone: "purple", name: "Reports", lines: ["Profit, distributor only", "Low and expiring stock", "Daily Excel by email"] },
        ]
      }
    ]
  },
  "snakes-ladders-party": {
    summary: "One game for Android phones and web browsers, played together or online",
    sections: [
      {
        title: "Ways to play",
        row: [
          { tone: "blue", name: "On one phone", lines: ["2 to 10 players", "Pass the phone around", "No server needed"] },
          { tone: "teal", name: "With friends online", lines: ["Private room, up to 10", "Join by code or invite link", "The host lets you in"] },
          { tone: "purple", name: "Random match", lines: ["2 to 5 players", "Matched automatically", "Starts within about a minute"] },
        ]
      },
      {
        title: "What happens on an online turn",
        steps: [
          { tone: "blue", name: "Tap roll", lines: ["The app only asks for a roll, it never picks the number"] },
          { tone: "purple", name: "Server rolls", lines: ["Secure random dice, so nobody can cheat"] },
          { tone: "teal", name: "Piece moves", lines: ["Same rules for all: up the ladders, down the snakes"] },
          { tone: "green", name: "Everyone sees", lines: ["All screens update live, then it is the next player's turn"] },
        ],
        note: "First to land exactly on 100 wins. If you lose connection, you are put back in your game when you return."
      },
      {
        title: "What is behind it",
        row: [
          { tone: "gray", name: "Game server", lines: ["Runs every online game", "Checks every message", "Real time with Socket.IO"] },
          { tone: "amber", name: "Accounts", lines: ["Google sign-in or guest", "Friends and leaderboard", "Saved in Firebase"] },
          { tone: "coral", name: "Extras", lines: ["Quick chat", "Push notifications", "English, Sinhala, Tamil"] },
        ]
      }
    ]
  },
  pschool: {
    summary: "School staff keep parent and student records in one place",
    sections: [
      {
        title: "What staff can do",
        row: [
          { tone: "blue", name: "Parents", lines: ["Search, add, edit, delete", "See each parent's children"] },
          { tone: "teal", name: "Students", lines: ["Search, add, edit, delete", "Filter the list by parent"] },
        ],
        hub: { tone: "purple", name: "Website (Blazor WebAssembly)", lines: ["Runs in the browser and checks each form before sending"] }
      },
      {
        title: "What happens when a record is saved",
        steps: [
          { tone: "blue", name: "Fill the form", lines: ["Staff enter details, mistakes are shown straight away"] },
          { tone: "purple", name: "API checks", lines: ["The same rules are checked again on the server"] },
          { tone: "teal", name: "Saved", lines: ["Stored in the PostgreSQL database"] },
          { tone: "green", name: "List updates", lines: ["One page of results at a time, however many records"] },
        ],
        note: "The form and the API share one set of rules, so they can never disagree."
      },
      {
        title: "Rules it protects",
        row: [
          { tone: "coral", name: "No student left alone", lines: ["Every student has a parent", "A parent with students cannot be deleted"] },
          { tone: "amber", name: "Always up to date", lines: ["Sibling count is worked out each time, never stored"] },
          { tone: "gray", name: "Easy to run", lines: ["One Docker command starts the site, API and database with sample data"] },
        ]
      }
    ]
  },
  "bank-api": {
    summary: "The behind-the-scenes service that bank staff use to manage accounts",
    sections: [
      {
        title: "What staff can do",
        row: [
          { tone: "blue", name: "Accounts", lines: ["Open, view, update, close", "Search and filter"] },
          { tone: "teal", name: "Money", lines: ["Deposit and withdraw", "Every change recorded"] },
          { tone: "purple", name: "Statements", lines: ["Full transaction history", "Newest first"] },
        ],
        hub: { tone: "gray", name: "One API and one database", lines: ["Every request passes the safety checks before it reaches an account"] }
      },
      {
        title: "What happens to a withdrawal",
        steps: [
          { tone: "blue", name: "Log in", lines: ["Staff get a signed token that proves who they are"] },
          { tone: "purple", name: "Checked", lines: ["Is the token valid?", "Too many requests?", "Amount allowed?"] },
          { tone: "amber", name: "Balance check", lines: ["Not enough money?", "Refused, and nothing changes"] },
          { tone: "green", name: "Recorded", lines: ["New balance and transaction saved together"] },
        ],
        note: "The balance and its record are saved as one step, so one can never be stored without the other."
      },
      {
        title: "Rules it protects",
        row: [
          { tone: "coral", name: "Closing accounts", lines: ["Refused while money is still in the account"] },
          { tone: "amber", name: "Passwords", lines: ["Stored only as hashes", "Login attempts are limited"] },
          { tone: "gray", name: "Quality", lines: ["Automated tests run on every code change"] },
        ]
      }
    ]
  },
  "esp32-gps-navigator": {
    summary: "A handheld device that points you to saved places, no phone signal needed",
    sections: [
      {
        title: "What is inside",
        row: [
          { tone: "blue", name: "GPS module", lines: ["Where you are", "Speed, date and time"] },
          { tone: "teal", name: "Compass", lines: ["Which way you face", "Used when moving slowly"] },
          { tone: "amber", name: "4 buttons", lines: ["Up, down, enter, back", "Work the menus"] },
        ],
        oneWay: true,
        hub: { tone: "gray", name: "ESP32 microcontroller", lines: ["Works out distance, direction and arrival time, then draws them on a small OLED screen"] }
      },
      {
        title: "What happens on a trip",
        steps: [
          { tone: "blue", name: "Save a place", lines: ["Mark where you are, or add it from your phone"] },
          { tone: "purple", name: "Pick it", lines: ["Choose from up to 400 places, nearest first if you like"] },
          { tone: "teal", name: "Follow", lines: ["Arrow, left or right, distance left and arrival time"] },
          { tone: "green", name: "Arrive", lines: ["Within 15 metres the screen says ARRIVED"] },
        ],
        note: "At walking pace it trusts the compass. When you move faster it switches to the GPS direction."
      },
      {
        title: "Managing places from a phone",
        steps: [
          { tone: "coral", name: "Hold ENTER", lines: ["The device starts its own Wi-Fi"] },
          { tone: "purple", name: "Open the web page", lines: ["Add, edit or delete places", "Import or export a list"] },
          { tone: "teal", name: "Kept on the device", lines: ["Saved in its memory, even when switched off"] },
        ]
      }
    ]
  },
  stitchmonitor: {
    summary: "Measures when a sewing machine is running. University group project, led by Alaric",
    sections: [
      {
        title: "What is on the machine",
        row: [
          { tone: "blue", name: "Pedal sensor", lines: ["Infrared sensor sees when the pedal is pressed"] },
          { tone: "amber", name: "Temperature sensor", lines: ["Reads heat and humidity in the work area"] },
        ],
        oneWay: true,
        hub: { tone: "gray", name: "ESP32 microcontroller", lines: ["Reads both sensors and sends the readings over Wi-Fi"] }
      },
      {
        title: "What happens when someone sews",
        steps: [
          { tone: "blue", name: "Pedal pressed", lines: ["The sensor notices and the ESP32 sends ON"] },
          { tone: "coral", name: "Pedal released", lines: ["The sensor notices and the ESP32 sends OFF"] },
          { tone: "purple", name: "Saved", lines: ["PHP stores the event with its time in a MySQL database"] },
          { tone: "green", name: "Shown", lines: ["The web dashboard lists the events for that day"] },
        ]
      },
      {
        title: "What the supervisor sees",
        row: [
          { tone: "teal", name: "Working time", lines: ["Pick any date to see that day's total"] },
          { tone: "purple", name: "Event log", lines: ["Every start and stop with its time"] },
          { tone: "amber", name: "Live conditions", lines: ["Temperature and humidity, refreshed every second"] },
        ]
      }
    ]
  },
  "legal-ai": {
    summary: "Ask questions about Sri Lankan law and read the documents behind it",
    sections: [
      {
        title: "Who uses it",
        row: [
          { tone: "blue", name: "Free user", lines: ["3 questions per hour", "Reads the documents"] },
          { tone: "teal", name: "Subscriber", lines: ["10 questions per hour", "Subscription lasts 30 days"] },
          { tone: "purple", name: "Admin", lines: ["Uploads legal documents", "Manages users"] },
        ],
        hub: { tone: "gray", name: "Web app, server and database", lines: ["Handles accounts, question limits, documents and the link to Google's Gemini AI"] }
      },
      {
        title: "What happens to a question",
        steps: [
          { tone: "blue", name: "Sign in", lines: ["Account confirmed by an email link"] },
          { tone: "purple", name: "Ask", lines: ["Type a question in plain language"] },
          { tone: "amber", name: "Gemini answers", lines: ["Told to focus only on Sri Lankan law"] },
          { tone: "green", name: "Read", lines: ["Answer appears in the chat, ready for a follow-up"] },
        ]
      },
      {
        title: "What else it offers",
        row: [
          { tone: "coral", name: "Legal library", lines: ["The Constitution and Acts of Parliament to read in the app"] },
          { tone: "teal", name: "Account help", lines: ["Reset a forgotten password by email"] },
          { tone: "gray", name: "Feedback", lines: ["Users can send a review straight from the site"] },
        ]
      }
    ]
  },
  alagist: {
    summary: "Beauty and wellness booking in India. A company project Alaric worked on at Zucus.in",
    sections: [
      {
        title: "Who it brings together",
        row: [
          { tone: "blue", name: "Customers", lines: ["Looking for a beauty or wellness service nearby"] },
          { tone: "teal", name: "Salons, spas, studios", lines: ["Offer services at their own place"] },
          { tone: "purple", name: "Freelance artists", lines: ["Independent professionals offering their services"] },
        ],
        hub: { tone: "gray", name: "One booking platform", lines: ["Customers find and book, service providers get booked"] }
      },
      {
        title: "What a customer does",
        steps: [
          { tone: "blue", name: "Search", lines: ["Look for a service near them"] },
          { tone: "purple", name: "Choose", lines: ["A salon, spa, studio or freelance artist"] },
          { tone: "teal", name: "Decide where", lines: ["At the salon, or a service at home"] },
          { tone: "green", name: "Book", lines: ["Make the booking on the platform"] },
        ]
      },
      {
        title: "What Alaric worked on, as part of the company's team",
        row: [
          { tone: "coral", name: "Screens", lines: ["React components", "React Query for live data"] },
          { tone: "amber", name: "Server logic", lines: ["Node.js backend", "Prisma for data access"] },
          { tone: "purple", name: "Database changes", lines: ["Ran the migrations as the platform grew"] },
        ]
      }
    ]
  },
  "movie-ticket-booking": {
    summary: "Customers book cinema seats online, admins run the listings",
    sections: [
      {
        title: "Who uses it",
        row: [
          { tone: "blue", name: "Customer", lines: ["Browses movies, picks seats, pays online, leaves reviews"] },
          { tone: "purple", name: "Cinema admin", lines: ["Adds and removes movies, sets showtimes, sees bookings"] },
        ],
        hub: { tone: "gray", name: "One web app and one database", lines: ["Java Servlets handle each request, MySQL stores movies, showtimes and bookings"] }
      },
      {
        title: "What happens to a booking",
        steps: [
          { tone: "blue", name: "Pick a show", lines: ["Choose the movie, the date and the time"] },
          { tone: "teal", name: "Pick seats", lines: ["Seats already sold for that show are marked"] },
          { tone: "amber", name: "Pay", lines: ["Online through the PayHere payment service"] },
          { tone: "green", name: "Ticket sent", lines: ["Seats are booked and the ticket is emailed"] },
        ],
        note: "Seats are only marked as sold after PayHere reports a successful payment."
      },
      {
        title: "What the admin controls",
        row: [
          { tone: "coral", name: "Movies", lines: ["Title, poster, length and ticket price"] },
          { tone: "purple", name: "Showtimes", lines: ["Which times run on which dates"] },
          { tone: "teal", name: "Bookings and reviews", lines: ["Look up seats by show", "Read customer reviews"] },
        ]
      }
    ]
  },
  "garbage-spotting": {
    summary: "Residents report rubbish on a map so collection teams know where to go",
    sections: [
      {
        title: "Who uses it",
        row: [
          { tone: "blue", name: "Resident", lines: ["Reports spots", "Sees own reports"] },
          { tone: "coral", name: "Captain", lines: ["Flags urgent spots", "Clears finished ones"] },
          { tone: "teal", name: "Collecting staff", lines: ["See every spot on the map"] },
          { tone: "purple", name: "Admin", lines: ["Registers staff", "Posts articles"] },
        ],
        hub: { tone: "gray", name: "One website and one database", lines: ["PHP and MySQL store the reports, Google Maps shows where they are"] }
      },
      {
        title: "What happens to a report",
        steps: [
          { tone: "blue", name: "Spotted", lines: ["Resident takes a photo and shares the location"] },
          { tone: "amber", name: "Rated", lines: ["Urgency from 1 to 5, plus a short description"] },
          { tone: "coral", name: "On the map", lines: ["Staff see a flag, red if the captain marks it urgent"] },
          { tone: "green", name: "Cleared", lines: ["Team plans the trip, then the captain removes the report"] },
        ]
      },
      {
        title: "What each map pin shows",
        row: [
          { tone: "teal", name: "Photo", lines: ["What the spot looks like"] },
          { tone: "purple", name: "Description", lines: ["What the resident wrote about it"] },
          { tone: "amber", name: "Exact place", lines: ["Used to plan the collection route"] },
        ]
      }
    ]
  },
  "store-app": {
    summary: "Shop software for Windows that keeps working without internet",
    sections: [
      {
        title: "Who uses it",
        row: [
          { tone: "blue", name: "Clerk", lines: ["Sells and takes payment", "Sees only what is allowed"] },
          { tone: "purple", name: "Owner", lines: ["Stock, reports, backups", "Decides what clerks may do"] },
        ],
        hub: { tone: "gray", name: "One program and one encrypted file on the shop's PC", lines: ["Checks permission for every action, then records sales, stock and cash"] }
      },
      {
        title: "What happens at the counter",
        steps: [
          { tone: "blue", name: "Add items", lines: ["Scan a barcode, or type a name or item number"] },
          { tone: "purple", name: "Price it", lines: ["Offers and discounts are worked out"] },
          { tone: "amber", name: "Take payment", lines: ["Cash, card or bank"] },
          { tone: "green", name: "Bill saved", lines: ["Stock goes down and the bill can be printed"] },
        ],
        note: "A finished sale is never changed or deleted. A refund is a new bill."
      },
      {
        title: "What else it keeps track of",
        row: [
          { tone: "teal", name: "Buying", lines: ["Suppliers and purchases", "What the shop still owes"] },
          { tone: "coral", name: "End of day", lines: ["Count the cash", "Compare it with the sales"] },
          { tone: "amber", name: "Backups", lines: ["Made automatically", "Locked with a password"] },
        ]
      }
    ]
  },
  "clinic-support": {
    summary: "Patients book a queue number and follow the queue from their phone",
    sections: [
      {
        title: "Who uses it",
        row: [
          { tone: "blue", name: "Patient", lines: ["Asks for a number", "Follows the queue live"] },
          { tone: "teal", name: "Assistant", lines: ["Approves requests", "Calls the next number"] },
          { tone: "purple", name: "Doctor", lines: ["Also sets the timetable", "Sees reports and activity"] },
        ],
        hub: { tone: "gray", name: "One website and one database for every clinic", lines: ["Each clinic has its own address, and can only ever see its own data"] }
      },
      {
        title: "What happens to a booking",
        steps: [
          { tone: "blue", name: "Requested", lines: ["Patient fills in a short form on the clinic's page"] },
          { tone: "purple", name: "Approved", lines: ["Staff accept it and the patient gets a queue number"] },
          { tone: "amber", name: "Waiting", lines: ["Phone and TV show the number being served now"] },
          { tone: "green", name: "Called", lines: ["Staff call the next number and the screens update"] },
        ],
        note: "Walk-in patients join the same queue. The TV shows numbers only, never names."
      },
      {
        title: "How it protects patients",
        row: [
          { tone: "coral", name: "Private data", lines: ["Names and phone numbers are wiped after 30 days"] },
          { tone: "amber", name: "Safe sign-in", lines: ["Doctors need a code from their phone to log in"] },
          { tone: "teal", name: "Backups", lines: ["An encrypted copy is made every night"] },
        ]
      }
    ]
  },
  acalculator: {
    summary: "A free scientific calculator that never needs the internet",
    sections: [
      {
        title: "Two versions, same answers",
        row: [
          { tone: "blue", name: "Android app", lines: ["Android 7 and newer", "No internet permission"] },
          { tone: "teal", name: "Web version", lines: ["iPhone, iPad, computers", "Works offline once opened"] },
        ],
        hub: { tone: "gray", name: "The same calculation rules in both", lines: ["The web version is tested with the Android app's own test cases"] }
      },
      {
        title: "What happens to a calculation",
        steps: [
          { tone: "blue", name: "Type it", lines: ["Tap anywhere to edit, with undo and redo"] },
          { tone: "purple", name: "Read", lines: ["Split into numbers and operations, in the right order"] },
          { tone: "amber", name: "Work it out", lines: ["Exact decimals, so 0.1 + 0.2 is really 0.3"] },
          { tone: "green", name: "Answer", lines: ["Shown as a decimal or a fraction, and kept in history"] },
        ]
      },
      {
        title: "Made for students",
        row: [
          { tone: "coral", name: "Exam functions", lines: ["nCr, nPr, mean and standard deviation"] },
          { tone: "purple", name: "Equation solver", lines: ["Quadratics, and up to three unknowns"] },
          { tone: "teal", name: "For everyone", lines: ["No ads or accounts", "English, Sinhala, Tamil"] },
        ]
      }
    ]
  },
  "serendib-trails": {
    summary: "A demo website for a Sri Lankan tour company, with a made-up brand",
    sections: [
      {
        title: "What visitors can do",
        row: [
          { tone: "blue", name: "Browse tours", lines: ["Prices, routes and day-by-day plans"] },
          { tone: "teal", name: "Make it theirs", lines: ["11 languages, dark mode", "Prices in their own currency"] },
          { tone: "purple", name: "Plan a trip", lines: ["Dates, people, interests and pick-up place"] },
        ],
        oneWay: true,
        hub: { tone: "green", name: "WhatsApp", lines: ["Every enquiry becomes a chat with the tour company"] }
      },
      {
        title: "What happens to an enquiry",
        steps: [
          { tone: "blue", name: "Fill the plan", lines: ["Choose nights, travellers and interests"] },
          { tone: "purple", name: "See the message", lines: ["It is written as you choose"] },
          { tone: "green", name: "Send it", lines: ["WhatsApp opens with the message ready"] },
        ]
      },
      {
        title: "How it is built",
        row: [
          { tone: "gray", name: "Ready-made pages", lines: ["Built in advance, so there is no server or database to run"] },
          { tone: "amber", name: "Easy to rebrand", lines: ["One settings file holds the name, colours and contact details"] },
          { tone: "coral", name: "Easy to add tours", lines: ["Each tour is one file, with its words in each language"] },
        ]
      }
    ]
  },
  "meter-lk": {
    summary: "Photograph the electricity meter and see what the bill may be",
    sections: [
      {
        title: "What happens to a photo",
        steps: [
          { tone: "blue", name: "Take a photo", lines: ["Of the meter, or type the number"] },
          { tone: "purple", name: "Check it", lines: ["The phone reads the number and you confirm it"] },
          { tone: "amber", name: "Work it out", lines: ["Units used, priced block by block"] },
          { tone: "green", name: "See the bill", lines: ["An estimate, with every step shown"] },
        ],
        note: "It is an estimate only. The official bill can be different."
      },
      {
        title: "How the rates stay up to date",
        steps: [
          { tone: "gray", name: "Daily check", lines: ["A small service looks at the regulator's rates"] },
          { tone: "teal", name: "Published", lines: ["As one small file online"] },
          { tone: "blue", name: "Downloaded", lines: ["The app keeps the last good copy for offline use"] },
        ]
      },
      {
        title: "What else it does",
        row: [
          { tone: "teal", name: "Daily readings", lines: ["Bill so far", "Estimate for 30 days"] },
          { tone: "coral", name: "History", lines: ["Bills by month", "Paid or not paid"] },
          { tone: "purple", name: "Private", lines: ["No account needed", "Backup to Google Drive is optional"] },
        ]
      }
    ]
  },
  micaroki: {
    summary: "The phone becomes a mic for the speaker that is playing the song",
    sections: [
      {
        title: "What plays at the same time",
        row: [
          { tone: "coral", name: "The song", lines: ["YouTube or another app", "Lyrics stay on screen"] },
          { tone: "blue", name: "Your voice", lines: ["The phone's own mic", "Floating controls on top"] },
        ],
        oneWay: true,
        hub: { tone: "gray", name: "One speaker", lines: ["Bluetooth or wired, playing both together"] }
      },
      {
        title: "What happens to your voice",
        steps: [
          { tone: "blue", name: "Picked up", lines: ["By the phone's mic"] },
          { tone: "purple", name: "Cleaned", lines: ["Quiet sounds are cut and the music is reduced"] },
          { tone: "amber", name: "Shaped", lines: ["Volume and echo, kept below a safe peak"] },
          { tone: "green", name: "Played", lines: ["Out of the speaker"] },
        ],
        note: "Bluetooth adds some delay, so the app can measure it for your speaker."
      },
      {
        title: "Good to know",
        row: [
          { tone: "teal", name: "Private", lines: ["Never records", "No internet permission"] },
          { tone: "amber", name: "Safe start", lines: ["The mic stays off until a speaker is connected"] },
          { tone: "gray", name: "Small", lines: ["About 1 MB", "Android 10 and newer"] },
        ]
      }
    ]
  }
};
