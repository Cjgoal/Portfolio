// To add a project: copy a { ... }, block, paste it where you want it, and edit it.
// Only id, title and thumbnail are required.
//   id        short unique name, used for sharing (yoursite/#cnc)
//   category  shown on the tile when hovering
//   link      card opens another website instead of a popup
//   video     YouTube embed link     pdf     path to a PDF
//   images    list of photo paths    details longer write-up
const projects = [
{
  id: "LVHV", category: "FSAE",
  title: "27E LV-HV Lead",
  summary: "Differential assembly and scatter shield design for UC Riverside’s Formula SAE vehicle.",
  thumbnail: "assets/highlander racing.jpg",
  details: "As a Drivetrain Engineering Associate with Highlander Racing, I designed a complete differential assembly and scatter shield. I applied SolidWorks finite element analysis to minimize deflection while maintaining low weight, and produced detailed engineering drawings.",
  images: []
},
{
  id: "Battery", category: "FSAE",
  title: "27E Battery Lead",
  summary: "Lead a team of 8 Engineers to design our 27E Subpacks and Battery container. ",
  thumbnail: "assets/highlander racing.jpg",
  details: "As the Battery Lead I worked to re-design and manufacture our Battery Cointainer and directed & oversaw the design of our new subpacks. I developed a bus bar calcuator to help us design effective and efficently sized bus bars.",
  images: []
},
{
  id: "intern", category: "FSAE",
  title: "Highlander Racing Drivetrain Assoctiate & Systems",
  summary: "Learned Solidworks FEA through designing a differential mount and worked hands on to help assemble the car.",
  thumbnail: "assets/highlander racing.jpg",
  pdf: "assets/Drivetrain Intern Project.pdf",
  details: "As a Drivetrain Engineering Associate with Highlander Racing, I designed a complete differential assembly and scatter shield. I applied SolidWorks finite element analysis to minimize deflection while maintaining low weight, and produced detailed engineering drawings.",
  images: ["assets/FSAE ScatterShield Drawing.png", "assets/IMG_6525.jpeg", "assets/IMG_6524.jpeg", "assets/IMG_6508.jpeg"]
},
{
  id: "combat", category: "Robotics",
  title: "60 lb Combat Robot",
  summary: "A 60 lb heavyweight robot engineered for impact durability within a limited budget.",
  thumbnail: "assets/IMG_6491.jpeg",
  video: "https://www.youtube.com/embed/-laG-haSI4I",
  details: "I designed and fabricated a combat robot featuring a 6061 aluminum frame and a high kinetic energy steel weapon, with a design tip speed of 250 mph. The robot competed at RoboGames 2024 in San Jose.",
  images: ["Robot.jpeg", "Robot 2.jpeg", "burnt robot.JPG", "RoboGames 2024.png", "IMG_3930.jpeg", "IMG_4090.jpeg", "IMG_4160.jpeg", "IMG_4198.jpeg", "IMG_4200.jpeg", "IMG_4201.jpeg", "IMG_4219.jpeg", "IMG_4391.jpeg", "IMG_4397.jpeg", "IMG_9849.jpeg"].map(f => "assets/" + f)
},
{
  id: "ride-shield", category: "Capstone",
  title: "Ride Shield (Capstone)",
  summary: "An automated, Bluetooth-activated bicycle security system.",
  thumbnail: "assets/IMG_5276.jpeg",
  video: "https://www.youtube.com/embed/GA05c-eLNOg",
  details: "This capstone project integrated a prototype mechanical braking system with a custom iPhone application that communicates with an ESP32 over Bluetooth Low Energy. It was presented to local technology groups in the Tri-Valley."
},
{
  id: "pixels", category: "Personal project",
  title: "Pleasanton Pixels",
  summary: "Computer-controlled holiday light displays.",
  thumbnail: "assets/Pleasanton Pixels 1.JPG",
  video: "https://www.youtube.com/embed/tC4W2WbGR0o",
  details: "A large-scale engineering project encompassing Raspberry Pi control, custom power distribution, mechanical display design, manufacturing, and xLights sequencing.",
  // "Pixel tree.HEIC" left out: most browsers can't show HEIC. Convert it to JPG, then add it.
  images: ["Halloween Outdoor Setup.JPG", "Controller Box.JPG", "Light Wall & Tune to sign.JPG", "Hosue layout.png", "Snowflakes.jpeg", "Soldering.JPG", "Drilling PVC.JPG", "sequnce.png", "Pleasanton Pixels 2.JPG", "Pleasanton Pixels 3.JPG", "Pleasanton Pixels 4.JPG"].map(f => "assets/" + f)
},
{
  id: "cnc", category: "Personal project",
  title: "CNC Router",
  summary: "A CNC router built to support personal fabrication projects.",
  thumbnail: "assets/IMG_4555.jpeg",
  details: "I built and learned to operate a CNC router running LinuxCNC, using Fusion 360 for CAM. I have machined a range of materials with it, including HDPE, plywood, and aluminum.",
  images: ["assets/Cnc build 2.JPG", "assets/Cnc build.JPG", "assets/IMG_4555.jpeg"]
},
{
  id: "fabrication", category: "Coursework",
  title: "Manufacturing and Fabrication",
  summary: "Practical coursework in welding, automotive technology, and robotics.",
  thumbnail: "assets/Welding Class.jpeg",
  video: "https://www.youtube.com/embed/h1hCHBayH5Q",
  details: "Formal training in multiple welding processes, metal manufacturing, 3D printing, laser cutting, and fabrication.",
  images: ["assets/Welding Class.jpeg", "assets/Automotive Class.jpeg", "assets/IMG_3925.jpeg", "assets/IMG_5657.jpeg"]
},
{
  id: "award", category: "Recognition",
  title: "Dreammakers and Risk-Takers Award",
  summary: "Recognized in a Pleasanton Weekly feature on innovation in the Tri-Valley.",
  thumbnail: "assets/Dream Makers & Risk-Takers.jpg",
  link: "https://www.pleasantonweekly.com/news/2024/12/11/the-future-of-innovation-bold-students-honored-as-tri-valleys-2024-dreammakers-and-risktakers/"
},
{
  id: "misc", category: "Other",
  title: "Additional Projects and Activities",
  thumbnail: "assets/Plane.jpeg",
  images: ["assets/Plane.jpeg", "assets/athletic net time.png", "assets/IMG_5752.jpeg", "assets/IMG_4778.jpeg"]
}
];
