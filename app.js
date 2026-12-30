const projects = [
  {id:'route', title:'Route Looper', category:'MOBILE APPLICATION', color:'#a33c54', wash:'#f3dce1', tags:['C#','.NET MAUI','Python','GitHub Actions','Docker'], repo:'RouteLooper', link:'https://play.google.com/store/apps/details?id=com.routelooper.app&pcampaignid=web_share', linkLabel:'Google Play', description:'A route-planning app for runners, cyclists and drivers, with map previews, elevation details and GPX export. GitHub Actions checks the app and API and packages backend release candidates.', detail:'The .NET MAUI Android app connects to a FastAPI routing service powered by GraphHopper. Its application layer uses a gateway interface to separate route planning from HTTP. GitHub Actions runs tests, builds the Android app and API container, and packages backend release candidates.'},
  {id:'ir-replay', title:'Raspberry Pi IR Receiver and LED Replay', category:'EMBEDDED C & LINUX GPIO', color:'#3c6d67', wash:'#dce9e5', tags:['C','Linux','GPIO device driver','Electronics','Git','Jenkins'], repo:'RaspberryPiIRReceiverReplay', description:'I built a C program that reads infrared remote activity on a Raspberry Pi, records the receiver’s mark and space timings, and replays that pattern on a visible red LED. A green LED signals activity, while Jenkins builds the program and runs its automated checks.', detail:'This project explores how low-level software connects to real hardware. A TSOP4438 receiver feeds remote-control activity into the Raspberry Pi, where C code uses Linux’s GPIO character-device interface to monitor edge events and record their timing. The program can replay the captured mark and space envelope on a transistor-driven red LED, while a green LED indicates detected activity. The red LED displays the timing pattern; it does not transmit infrared or reproduce the original remote command.'},
  {id:'diagnostics', title:'Raspberry Pi Hardware Diagnostics', category:'EMBEDDED LINUX & CI', color:'#37624e', wash:'#dce9df', tags:['C','Embedded Linux','Python','OOP testing','Jenkins','Git'], repo:'raspberry-pi-hardware-diagnostics', description:'I built a small embedded Linux project that uses C to control an LED connected to a Raspberry Pi. It includes a Python test suite, a Makefile and a Jenkins pipeline that builds the program and runs its tests.', detail:'This project gave me a practical way to explore how software interacts with hardware. I wrote a C command-line program that controls an LED through Linux’s brightness interface, with commands to turn it on or off, blink it a chosen number of times and run a self-test. Python tests check the program using temporary files in place of the device interface, and Jenkins builds the executable and runs the test suite.'},
  {id:'genetic', title:'Genetic Algorithm Visualiser', category:'ALGORITHM VISUALISATION', color:'#25665d', wash:'#d6e9df', tags:['Python','Django','OOP'], repo:'GeneticAlgorithmVisualiser', link:'https://one-path.onrender.com/', linkLabel:'Visit website', description:'An interactive travelling salesperson visualiser comparing genetic search with brute force across a map of islands.', detail:'A shared RouteSearch base class handles validation and scoring. The genetic solver adds tournament selection, ordered crossover and mutation.'},
  {id:'cards', title:'Threaded Card Game', category:'CONCURRENT PROGRAMMING', color:'#773e79', wash:'#ecdded', tags:['Java','Threads','OOP'], repo:'CardGameWithThreading', description:'A multiplayer card simulation in Java where each player runs in a separate thread and exchanges cards with neighbouring decks.', detail:'The Player class extends Thread and maintains its own hand and references to adjacent decks. A shared game object communicates when a player wins.'},
  {id:'enigma', title:'C++ Enigma Machine', category:'CIPHER SIMULATION', color:'#485b92', wash:'#dfe4f4', tags:['C++','OOP'], repo:'EnigmaMachine', description:'A C++ simulation of the Enigma cipher, with configurable rotors, a reflector and a plugboard.', detail:'The Rotors class models rotor positions and traverses the wiring in both directions as each character is transformed.'},
  {id:'sorting', title:'Sorting Algorithms', category:'A-LEVEL PROJECT', color:'#86512d', wash:'#f0dfc9', tags:['Python','Visualisation','A-Level'], repo:'Visual-Representation-of-Sorting-Algorithms', description:'This is my A-level project. It visualises sorting algorithms by scrambling an image and sorting its pixels back into place, with timing comparisons across image resolutions.', detail:'This is my A-level project exploring how sorting algorithms behave as the amount of data grows. Choose an image and an algorithm, then watch the visualiser restore the shuffled pixels to their original positions.'},
  {id:'mot', title:'MOT Predictor', category:'IN DEVELOPMENT', color:'#84602a', wash:'#eee1c7', tags:['Machine learning','DVLA MOT dataset','In progress'], description:'This in-progress project uses the DVLA MOT test dataset to explore machine learning predictions of MOT outcomes. The next steps are to prepare the historic vehicle and test records, select useful features, and evaluate models against held-out data.', detail:'I’m exploring how machine learning can use the DVLA MOT test dataset to predict MOT outcomes. The project focuses on preparing the data, identifying relevant vehicle and test-history features, and comparing model predictions with held-out records. It is still in development.'},
  {id:'snake', title:'Snake Game', category:'CONSOLE GAME', color:'#486638', wash:'#dfebd4', tags:['C++','Game loop'], repo:'SnakeGameConsoleApplication', description:'A console snake game built in C++, with directional input, food collection, collision detection and scoring.', detail:'The game loop updates the tail, moves the head and checks for collisions with walls and the snake’s own body.'},
  {id:'2048', title:'2048 Clone', category:'CONSOLE GAME', color:'#9b4431', wash:'#f3dcd2', tags:['C#','Game logic'], repo:'2048GameClone', description:'A C# take on 2048, with a four-by-four board, directional moves, tile merging and score tracking.', detail:'The game stores the board in a two-dimensional array and processes each move through tile shifting and merging routines.'},
  {id:'poetry', title:'Poetry Rhyme Tool', category:'WEB TOOL', color:'#765638', wash:'#ede2d0', tags:['HTML','CSS','JavaScript','API integration'], repo:'PoetryRhymeTool', website:'https://dightful.github.io/PoetryRhymeTool/', description:'A small writing tool that uses the Datamuse API to find rhyming words and definitions for poetry and lyrics.', detail:'The browser fetches rhymes from the Datamuse API, falls back to near rhymes when needed and renders results with definitions.'}
];

let artId = 0;
const svg = (inside) => '<svg viewBox="0 0 720 440" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' + inside + '</svg>';
const rect = (x,y,w,h,fill,r=0,extra='') => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" '+extra+'/>';
const txt = (x,y,s,size,fill='#292c29',extra='') => '<text x="'+x+'" y="'+y+'" font-family="Arial, sans-serif" font-size="'+size+'" fill="'+fill+'" '+extra+'>'+s+'</text>';
const path = (d,stroke,width,extra='') => '<path d="'+d+'" fill="none" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const circle = (x,y,r,fill,extra='') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" '+extra+'/>';
const frame = (x,y,w,h) => rect(x+5,y+9,w,h,'#27241e19',12)+rect(x,y,w,h,'#fbf9f2',12,'stroke="#282820" stroke-opacity=".16"');
function routeArt() {
  const id = 'map'+(++artId);
  let s = '<defs><pattern id="'+id+'" width="92" height="70" patternUnits="userSpaceOnUse" patternTransform="rotate(-21 360 220)">'+
    rect(0,0,92,70,'#ead8d7')+rect(6,6,35,24,'#e1c6c6',2)+rect(47,6,39,24,'#e5cbca',2)+rect(6,37,55,27,'#e2c8c7',2)+rect(67,37,19,27,'#d9bfc0',2)+
    path('M0 0H92 M0 0V70 M0 34H92 M44 0V34 M64 34V70','#f9efea',5)+'</pattern></defs>';
  s += rect(0,0,720,440,'url(#'+id+')');
  s += '<path d="M0 275 Q80 205 125 234 T250 275 Q310 294 335 360 L370 440 H0Z" fill="#d2d9cb"/>';
  s += path('M0 302 Q80 235 137 263 T256 302 Q295 326 316 389','#b4c3b2',2);
  s += path('M0 325 Q80 263 132 289 T232 322 Q273 341 294 405','#b4c3b2',2);
  s += path('M-15 134 Q99 158 178 116 T362 84 Q441 109 520 55 T745 20','#fbf2eb',13);
  s += path('M-15 134 Q99 158 178 116 T362 84 Q441 109 520 55 T745 20','#dbc3ae',2);
  s += path('M85 -20 Q120 64 162 155 T242 265 Q279 309 351 340 T445 458','#fbf2eb',12);
  s += path('M85 -20 Q120 64 162 155 T242 265 Q279 309 351 340 T445 458','#dbc3ae',2);
  s += path('M-10 383 Q99 353 195 338 T374 282 Q424 242 481 209 T735 131','#fbf2eb',11);
  s += txt(70,208,'RIVERSIDE',9,'#847774','letter-spacing="2"')+txt(285,140,'OLD TOWN',9,'#847774','letter-spacing="2"')+
    txt(119,319,'Riverside Park',11,'#65745e','font-style="italic"')+txt(346,318,'Market Street',10,'#847774');
  const route='M171 300 L155 273 L178 244 L211 228 L232 197 L258 174 L292 160 L321 126 L354 119 L380 140 L397 174 L384 202 L357 224 L366 250 L338 276 L300 290 L265 286 L234 303 L204 311 Z';
  s += path(route,'#fff7f2',10)+path(route,'#a33c54',5);
  s += circle(171,300,10,'#fbf6ed','stroke="#a33c54" stroke-width="4"')+circle(171,300,3,'#a33c54');
  s += frame(476,64,222,316);
  s += rect(493,81,25,25,'#a33c54',7)+path('M500 95 Q497 87 506 87 Q514 90 509 97 Q504 102 500 95','#fff5ec',2);
  s += txt(525,99,'Route Looper',18,'#302b29','font-weight="700"');
  s += txt(493,130,'Plan your loop',12,'#756760')+rect(493,143,188,35,'#f0e9e1',5);
  s += txt(505,165,'Starting point',12,'#655c56');
  s += txt(493,201,'Travel mode',11,'#756760');
  for(let i=0;i<3;i++) s+=rect(493+i*64,210,59,30,i===1?'#a33c54':'#eee7df',5);
  s+=txt(503,229,'Run',11)+txt(568,229,'Cycle',11,'#fff')+txt(633,229,'Drive',11);
  s+=txt(493,263,'Target distance',11,'#756760')+txt(645,263,'8 km',12,'#302b29','font-weight="700"');
  s+=rect(493,276,188,4,'#e6d7d6',2)+rect(493,276,112,4,'#a33c54',2)+circle(605,278,6,'#a33c54');
  s+=rect(493,302,188,43,'#a33c54',6)+txt(587,328,'Generate route',13,'white','text-anchor="middle" font-weight="700"');
  s+=rect(20,16,130,30,'#fbf7ef',5)+txt(33,36,'●  Route preview',12,'#6d4b4c');
  return svg(s);
}
function otherArt(id, color, wash) {
  let s = rect(0,0,720,440,wash);
  const gridId='grid'+(++artId);
  s += '<defs><pattern id="'+gridId+'" width="24" height="24" patternUnits="userSpaceOnUse">'+path('M24 0H0V24',color,1,'opacity=".13"')+'</pattern></defs>'+rect(0,0,720,440,'url(#'+gridId+')');
  if(id==='mot') {
    s+=frame(154,75,412,286)+txt(190,121,'MOT TESTER',16,color,'font-weight="700" letter-spacing="2"');
    for(let i=0;i<3;i++) s+=rect(190,147+i*52,335,33,'#e8dfd0',4)+circle(208,163+i*52,6,color,'opacity=".45"');
    s+=txt(360,334,'IN DEVELOPMENT',11,color,'text-anchor="middle" letter-spacing="2"');
  } else if(id==='genetic') {
    s+=frame(65,49,590,334)+txt(91,82,'Island route search',17,'#28483f','font-weight="700"');
    s+=path('M144 208 L223 126 L362 147 L475 118 L559 205 L483 300 L325 281 L210 320 Z',color,3);
    [[144,208],[223,126],[362,147],[475,118],[559,205],[483,300],[325,281],[210,320]].forEach((p,i)=>{
      s+=circle(p[0],p[1],17,'#d3e5d5','stroke="#6e9a7b" stroke-width="2"')+txt(p[0],p[1]+5,String.fromCharCode(65+i),13,color,'text-anchor="middle" font-weight="700"');
    });
  } else if(id==='enigma') {
    s+=frame(67,67,586,300)+txt(95,100,'ROTOR ASSEMBLY',13,color,'font-weight="700" letter-spacing="2"');
    for(let i=0;i<3;i++){
      const x=195+i*164;
      s+=circle(x,218,68,'#c7cee5','stroke="#485b92" stroke-width="3"')+circle(x,218,51,'#eef0fa','stroke="#485b92" stroke-width="2"');
      for(let j=0;j<16;j++){const a=j*Math.PI/8;s+=circle(x+59*Math.cos(a),218+59*Math.sin(a),3,color);}
      s+=circle(x,218,25,color)+txt(x,225,['I','II','III'][i],18,'white','text-anchor="middle"');
    }
  } else if(id==='sorting') {
    s+=frame(63,58,594,321)+txt(89,92,'Pixel sorting',18,color,'font-weight="700"');
    for(let i=0;i<32;i++) for(let j=0;j<12;j++){
      const hue=(i*7+j*11)%55+15, light=35+((i*13+j*7)%37);
      s+=rect(91+i*16,115+j*19,15,18,'hsl('+hue+' 49% '+light+'%)',1);
    }
  } else if(id==='2048') {
    s+=rect(190,35,340,370,'#ad8271',14)+txt(211,66,'2048',20,'#fff7ee','font-weight="700"');
    const vals=[2,4,8,16,4,8,16,32,2,16,64,128,0,2,4,0];
    vals.forEach((v,i)=>{let x=207+(i%4)*77,y=83+Math.floor(i/4)*77;s+=rect(x,y,68,68,v?['#f3dfc4','#eab98b','#d98d63','#bd654b'][Math.min(3,Math.floor(Math.log2(v)/2))]:'#c69d88',6);if(v)s+=txt(x+34,y+41,v,22,'#493329','text-anchor="middle" font-weight="700"');});
  } else if(id==='snake') {
    s+=frame(73,58,574,323)+rect(91,78,538,283,'#263b2c',7);
    for(let i=0;i<19;i++)for(let j=0;j<10;j++)s+=rect(100+i*27,86+j*27,23,23,'#344b38',4);
    [[4,6],[5,6],[6,6],[7,6],[7,5],[7,4],[8,4],[9,4],[10,4],[11,4]].forEach(p=>s+=rect(100+p[0]*27,86+p[1]*27,23,23,'#a5cc76',5));
    s+=circle(535,152,10,'#f0a875');
  } else if(id==='cards') {
    for(let i=0;i<3;i++){
      const x=180+i*112,y=91+(i===1?-15:10);
      s+=frame(x,y,122,240)+txt(x+15,y+30,['A','Q','K'][i],20,color,'font-weight="700"')+
      txt(x+61,y+140,['♠','♥','♣'][i],52,color,'text-anchor="middle"');
    }
  } else if(id==='poetry') {
    s+=frame(92,53,536,332)+rect(92,53,536,53,'#30261a',10)+txt(117,86,'Poetry Writer',21,'#f5e9d3','font-weight="700"');
    s+=txt(119,143,'Find a rhyme',16,color,'font-weight="700"')+rect(118,158,485,36,'#ede2d0',5)+txt(132,181,'moon',15,'#58432d');
    ['June','tune','swoon','spoon'].forEach((w,i)=>{s+=txt(127,225+i*32,w,15,color)+path('M119 '+(235+i*32)+'H598','#dfd2bb',1);});
  }
  return svg(s);
}
function artFor(p) {
  return p.id === 'route' ? routeArt() : otherArt(p.id, p.color, p.wash);
}
function setColors(el,p) {
  el.style.setProperty('--project-color',p.color);
  el.style.setProperty('--project-wash',p.wash);
}
const list = document.getElementById('projects');
const codeNotes = {
  'ir-replay': 'This C function asks Linux for an input handle on the selected GPIO line and requests events for both edge directions. The kernel then reports timestamped changes through the returned file descriptor, which the capture code converts into the mark and space durations saved in the recording. It shows how the program works with the Linux GPIO device-driver interface without busy-waiting on the pin.',
  diagnostics: 'I wrote the C program to control the LED through Linux’s brightness interface, with input checks and error reporting around file operations. Its commands switch the LED on or off, blink it a selected number of times and run a self-test. The Python tests inherit from unittest.TestCase and point the program at temporary files, which lets me check its behavior without needing the Raspberry Pi connected. Jenkins runs the Makefile build and test targets. The project also includes a circuit schematic and a video of the hardware running; the automated tests check the software behavior, while the video shows the physical LED response.',
  route: 'RoutePlanningService validates the request and passes it to an IRouteGateway. Dependency injection lets the service work with any implementation of that interface, keeping the application logic independent of HTTP.',
  genetic: 'Ordered crossover preserves a segment from one parent and fills the remaining positions from the other. GeneticAlgorithm inherits from RouteSearch, which supplies shared scoring and validation. Tournament selection and mutation help the population explore new routes.',
  enigma: 'Rotor_Traversal maps a letter through a rotor using its current offset. The index wraps around the 26-letter alphabet, and the direction flag controls how the mapping is followed. This is an example of modular indexing and encapsulation inside the Rotors class.',
  sorting: 'The partition function chooses a pivot and swaps values so smaller elements move to one side. Quicksort uses this partition step recursively, while the visualiser redraws the image to show the changing order.',
  '2048': 'This method combines matching tiles and increases the score before moving the remaining values in the chosen direction. The game uses arrays, iteration and conditional logic to update its board.',
  snake: 'The logic function shifts the tail positions, moves the head and checks for collisions. It uses arrays and a direction switch to update the game state on each loop.',
  cards: 'Player extends Java’s Thread class and overrides run to draw and discard cards until the game ends. Inheritance allows each player to execute independently, while shared decks and game state coordinate the simulation.',
  poetry: 'The function requests rhyming words from Datamuse and falls back to near rhymes when needed. Async/await handles the network request, and array mapping turns the response into words and definitions for display.'
};
Object.assign(projects.find(p=>p.id==='enigma'), {
  detail:'The simulation sends each letter through rotating substitutions and a reflector, then back through the rotors. In the displayed pairs, the third rotor advances one row per input, changing which letters line up. The screenshots below show the console output in order.'
});
Object.assign(projects.find(p=>p.id==='cards'), {
  description:'A multithreaded Java card game where players draw from the deck on their left and discard to the deck on their right. The first to collect four cards of the same value wins.',
  detail:'Players and decks form a ring. Each player starts with four cards, draws from the left deck and discards a non-preferred card to the right deck. The player threads continue until someone has four matching values and signals the end of the game.'
});
function mediaFor(p, interactive=false) {
  if(p.id==='ir-replay') {
    const image='<img src="assets/ir-receiver-breadboard.jpg" alt="Raspberry Pi and infrared receiver circuit assembled on a breadboard">';
    return interactive ? '<button type="button" class="art media-frame ir-replay-photo" aria-label="Open Raspberry Pi IR receiver project view">'+image+'</button>' : '<div class="media-frame ir-replay-photo">'+image+'</div>';
  }
  if(p.id==='diagnostics') {
    const image='<img src="assets/raspberry-pi-led.jpg" alt="Raspberry Pi connected to a breadboard with a red LED and jumper wires">';
    return '<button type="button" class="art media-frame diagnostics-photo" aria-label="Open Raspberry Pi hardware diagnostics project view">'+image+'</button>';
  }
  if(p.id==='enigma') {
    return '<div class="media-frame enigma-stack" tabindex="0" role="region" aria-label="Enigma screenshots, scroll to see all three">'+
      ['top','middle','bottom'].map((n,i)=>'<img src="assets/enigma-'+n+'.png" alt="Enigma console screenshot '+(i+1)+'">').join('')+'</div>';
  }
  if(p.id==='sorting' || p.id==='snake') {
    const name=p.id==='snake'?'snake':'sorting';
    return '<div class="media-frame video-frame"><video controls playsinline preload="metadata" aria-label="'+p.title+' demonstration"><source src="assets/'+name+'-demo.mp4" type="video/mp4">Your browser does not support video.</video></div>';
  }
  const files={route:'route-looper.png','2048':'2048-console.png',cards:'card-ring.png'};
  if(files[p.id]) {
    const img='<img src="assets/'+files[p.id]+'" alt="'+(p.id==='cards'?'Player and deck ring':p.title+' screenshot')+'">';
    return interactive ? '<button type="button" class="art media-frame" aria-label="Open '+p.title+' project view">'+img+'</button>' :
      '<div class="media-frame">'+img+'</div>';
  }
  return interactive ? '<button type="button" class="art" aria-label="Open '+p.title+' project view">'+artFor(p)+
    '<span class="art-label">'+(p.id==='mot'?'COMING SOON':'VISUAL PREVIEW')+'</span></button>' :
    '<div class="art">'+artFor(p)+'</div>';
}
function routeOverview() {
  return '<section class="route-overview" aria-labelledby="route-overview-title">'+
    '<h3 id="route-overview-title">Inside Route Looper</h3>'+
    '<div class="route-sections">'+
    '<section><h4>What it does</h4><p>Choose a starting point, walking, cycling or driving, and a target distance. Route Looper generates a circular route along roads and paths, aiming to avoid repeated sections and match the requested distance.</p></section>'+
    '<section><h4>From request to route</h4><p>The .NET MAUI Android app sends route settings to a Python FastAPI service. The service validates the request and uses GraphHopper for routing. The app displays the route, distance, duration and elevation, with GPX export and a Google Maps link.</p></section>'+
    '<section><h4>Architecture</h4><p>The app separates domain models, application logic, infrastructure and the MAUI interface. IRouteGateway isolates the use case from HTTP and JSON. Constructor injection supplies dependencies, and transport profiles provide walking, cycling and driving mappings through polymorphism.</p></section>'+
    '<section><h4>CI and release candidates</h4><p>GitHub Actions runs xUnit and FastAPI contract tests, builds the API Docker image and produces an Android debug APK. Version tags trigger the checks again and package the backend image as a downloadable release candidate.</p></section>'+
    '</div><p class="route-source"><a class="text-link" href="https://github.com/Dightful/RouteLooper/tree/main/frontend#how-the-frontend-fits-together" target="_blank" rel="noopener noreferrer">Read the architecture on GitHub ↗</a> · <a class="text-link" href="https://github.com/Dightful/RouteLooper/actions/workflows/ci.yml" target="_blank" rel="noopener noreferrer">CI workflow ↗</a></p></section>';
}
function sortingOverview() {
  return '<section class="route-overview" aria-labelledby="sorting-overview-title">'+
    '<h3 id="sorting-overview-title">Algorithms and timing</h3>'+
    '<div class="route-sections"><section><h4>Available in the visualiser</h4>'+
    '<p>Bubble, Insertion, Cocktail, Heap, Quick, Radix, Shell, Selection and Bucket sort.</p></section>'+
    '<section><h4>Comparing performance</h4><p>An automatic stopwatch records each run. A SQLite database stores timings so you can compare algorithms and image sizes.</p></section>'+
    '</div></section>';
}
function diagnosticsOverview() {
  return '<section class="route-overview" aria-labelledby="diagnostics-overview-title">'+
    '<h3 id="diagnostics-overview-title">Hardware to software</h3>'+
    '<div class="route-sections">'+
    '<section><h4>Embedded C</h4><p>I wrote a Linux command-line program in C to control the LED through the system brightness interface. It can switch the LED on or off, blink it a requested number of times and run a self-test, while checking input and reporting file errors.</p></section>'+
    '<section><h4>Electronics</h4><p>The circuit connects a Raspberry Pi GPIO pin to a red LED through a series resistor. I included a schematic and checked the component documentation to understand the connections, then used the breadboard setup shown in the project video.</p></section>'+
    '<section><h4>Python OOP tests</h4><p>I wrote Python tests with classes that inherit from unittest.TestCase. They use temporary files in place of the Linux device interface, so I can check successful commands, invalid input, missing paths and blink behavior without relying on the physical Pi.</p></section>'+
    '<section><h4>Git and Jenkins CI</h4><p>I developed the project on feature branches and merged work through five pull requests. Jenkins then runs the Makefile build and automated tests and archives the executable, giving the project a repeatable build and check process.</p></section>'+
    '</div><p class="route-source">The automated tests check how the software behaves with a simulated device file. The demonstration video shows the self-test running on the Raspberry Pi and the physical LED responding.</p></section>';
}
function irReplayOverview() {
  return '<section class="route-overview ir-replay-overview" aria-labelledby="ir-replay-overview-title">'+
    '<h3 id="ir-replay-overview-title">From remote signal to Linux GPIO</h3>'+
    '<div class="ir-replay-sections">'+
    '<section><h4>C, Linux and GPIO driver</h4><p>The C program uses Linux’s GPIO character-device interface to request input and output line handles. It reads kernel-reported edge events and their timestamps from the IR receiver. This is low-level user-space code working through the Linux GPIO driver interface; it is not a custom kernel module.</p></section>'+
    '<section><h4>Electronics and datasheets</h4><p>The circuit combines a TSOP4438 receiver, two LEDs, resistors and a 2N2222 transistor. The wiring guide maps the receiver and LED signals to Pi GPIO lines and records the power and ground connections. It also calls out checking the exact receiver and transistor pinouts against their datasheets before wiring.</p></section>'+
    '<section><h4>Testing and software design</h4><p>The project separates GPIO access, LED state logic and waveform parsing into C modules. A write callback lets the controller be tested without a Raspberry Pi, and automated checks cover state changes and malformed capture records. I documented what the software tests can prove and what still needs checking on the wired Pi; OOP is shown in my genetic algorithm visualiser and threaded card game.</p></section>'+
    '<section><h4>Git and Jenkins</h4><p>I developed changes on focused Git branches and used pull requests to keep the work reviewable before merging. Jenkins checks out the configured revision, builds the C program and runs the automated checks. The pipeline verifies software behavior; capturing a real remote signal and checking the LEDs still require the wired Pi.</p></section>'+
    '</div><p class="route-source">The project documents the wiring and its limits so the software checks, Linux driver interaction and physical hardware behavior can be assessed separately.</p></section>';
}
function websiteLink(p) {
  return p.website ? '<p class="website-line"><a href="'+p.website+'" target="_blank" rel="noopener noreferrer">The website ↗</a></p>' : '';
}
projects.forEach((p,i) => {
  const row = document.createElement('article');
  row.className='project';
  row.id='project-'+p.id;
  setColors(row,p);
  row.innerHTML=mediaFor(p,true)+
    '<div class="project-copy"><div class="project-number">'+String(i+1).padStart(2,'0')+' / '+p.category+'</div>'+
    '<h2>'+p.title+'</h2>'+websiteLink(p)+'<p>'+p.description+'</p><div class="tags">'+p.tags.map(t=>'<span class="tag">'+t+'</span>').join('')+'</div>'+
    '<div class="project-buttons"><button class="open-project" type="button">Explore project <span aria-hidden="true">↗</span></button>'+
    (p.link ? '<a class="project-external" href="'+p.link.replace(/&/g,'&amp;')+'" target="_blank" rel="noopener noreferrer">'+p.linkLabel+' ↗</a>' : '')+'</div></div>';
  row.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>openProject(p,i)));
  list.appendChild(row);
});
function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function highlight(line,lang) {
  // Tokenise before escaping so source text can never become markup.
  const re=/(\/\/.*$|#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:class|def|return|if|else|for|while|public|private|static|void|int|new|using|const|async|await|let|function|import|from|try|catch|bool|double|char|auto|extends|final|this|throw|break|in|true|false|None|self|var)\b)/g;
  let out='',last=0,m;
  while((m=re.exec(line))) {
    out+=escapeHtml(line.slice(last,m.index));
    const token=m[0];
    const type=token.startsWith('//') || (token.startsWith('#') && lang==='Python') ? 'comment' : /^['"]/.test(token) ? 'string' : 'keyword';
    out+='<span class="'+type+'">'+escapeHtml(token)+'</span>';
    last=re.lastIndex;
  }
  return out+escapeHtml(line.slice(last));
}
const dialog=document.getElementById('detail');
const content=document.getElementById('detail-content');
let opener=null;
function openProject(p,i) {
  opener=document.activeElement;
  setColors(dialog,p);
  const snippet=window.PORTFOLIO_SNIPPETS.find(s=>s.id===p.id);
  const code=snippet ? '<section class="code-panel" aria-label="Source code excerpt"><div class="code-header"><span>'+snippet.filename+' · '+snippet.language+'</span><button type="button" class="copy-code">Copy</button></div><pre><code>'+
    snippet.code.split('\n').map((line,n)=>'<span class="code-line"><span class="line-number">'+(snippet.start+n)+'</span>'+highlight(line,snippet.language)+'</span>').join('')+
    '</code></pre></section>' : '<section class="code-panel"><div class="code-header">Project status</div><p style="padding:20px;line-height:1.5">Code excerpts will be available when this project is ready.</p></section>';
  const links=(p.repo ? '<a href="https://github.com/Dightful/'+p.repo+'" target="_blank" rel="noopener noreferrer">Source on GitHub ↗</a>' : '')+
    (p.link ? '<a href="'+p.link.replace(/&/g,'&amp;')+'" target="_blank" rel="noopener noreferrer">'+p.linkLabel+' ↗</a>' : '');
  const sourceImage=p.id==='genetic' ? '<img class="source-image" src="assets/genetic-graph.png" alt="Graph comparing genetic algorithm and brute-force route search"><p class="image-caption">Project output · genetic and brute-force comparison</p>' : '';
  const screenshot=p.id==='poetry' || p.id==='genetic' ? '<img class="project-screenshot" src="assets/'+(p.id==='poetry'?'poetry':'genetic')+'-screen.png" alt="'+p.title+' running in a browser"><p class="image-caption">Project interface · browser capture</p>' : '';
  const supplied=['route','ir-replay','diagnostics','enigma','sorting','snake','2048','cards'].includes(p.id);
  const preview=supplied ? mediaFor(p)+'<p class="image-caption">'+(p.id==='cards'?'Player and deck ring':p.id==='enigma'?'Console screenshots · scroll to view all three':p.id==='ir-replay'?'Raspberry Pi IR receiver circuit on the breadboard':['sorting','snake'].includes(p.id)?'Project demonstration':'Project screenshot')+'</p>' :
    screenshot || '<div class="art">'+artFor(p)+'</div><p class="image-caption">Illustrated project preview</p>';
  const diagnosticsDemo=p.id==='diagnostics' ? '<figure class="diagnostics-demo"><video controls playsinline preload="metadata" aria-label="Raspberry Pi LED self-test demonstration"><source src="assets/raspberry-pi-diagnostics-demo.mp4" type="video/mp4">Your browser does not support video.</video><figcaption>Hardware self-test running on the Raspberry Pi</figcaption></figure>' : '';
  const sqlView=p.id==='sorting' ? '<figure class="sorting-sql"><a href="assets/sorting-sql-code.svg" target="_blank" rel="noopener noreferrer" aria-label="Open full-size SQL code image"><img src="assets/sorting-sql-code.svg" alt="Python source excerpt showing SQLite queries in DataBWindow.loading"></a>'+
    '<figcaption><h3>SQLite timing queries</h3><p>This excerpt from MainFile.py queries the Runs and Algorithms tables using SQLite. It iterates over the returned rows and fills the Qt tables so recorded timings and algorithm names can be viewed in the application.</p></figcaption></figure>' : '';
  const note=codeNotes[p.id]?'<section class="code-explanation"><h3>A snippet of the code</h3><p>'+codeNotes[p.id]+'</p></section>':'';
  content.innerHTML='<div class="detail-kicker">PROJECT '+String(i+1).padStart(2,'0')+' / '+p.category+'</div>'+
    '<h2 class="detail-title" id="detail-title">'+p.title+'</h2>'+websiteLink(p)+'<p class="detail-description">'+p.detail+'</p>'+
    (p.id==='route'?routeOverview():p.id==='sorting'?sortingOverview():p.id==='diagnostics'?diagnosticsOverview():p.id==='ir-replay'?irReplayOverview():'')+
    '<div class="detail-grid'+(p.id==='enigma'?' enigma-detail':'')+'"><div>'+preview+diagnosticsDemo+sqlView+sourceImage+
    '<div class="detail-actions">'+links+'</div></div><div>'+
    (p.id==='enigma'?code+note:note+code)+'</div></div>';
  dialog.showModal();
  const copyButton=content.querySelector('.copy-code');
  if(copyButton) copyButton.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(snippet.code);
      copyButton.textContent='Copied';
    } catch {
      copyButton.textContent='Select code to copy';
    }
  });
  dialog.scrollTop=0;
  document.body.classList.add('modal-open');
  document.getElementById('close-detail').focus();
}
document.getElementById('close-detail').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{
  document.body.classList.remove('modal-open');
  if(opener) opener.focus({preventScroll:true});
});
function updateTheme() {
  const focusY=window.innerHeight*.46;
  let active=projects[0], best=Infinity;
  document.querySelectorAll('.project').forEach((row,i)=>{
    const r=row.getBoundingClientRect();
    const distance=focusY<r.top ? r.top-focusY : focusY>r.bottom ? focusY-r.bottom : 0;
    if(distance<best) {best=distance;active=projects[i];}
  });
  document.documentElement.style.setProperty('--accent',active.color);
  document.documentElement.style.setProperty('--wash',active.wash);
  document.body.classList.toggle('theme-active',window.scrollY>70);
  document.querySelector('meta[name="theme-color"]').content=window.scrollY>70 ? active.wash : '#f7f5f0';
}
let scheduled=false;
window.addEventListener('scroll',()=>{
  if(!scheduled) {
    scheduled=true;
    requestAnimationFrame(()=>{updateTheme();scheduled=false;});
  }
},{passive:true});
window.addEventListener('resize',updateTheme);
updateTheme();
