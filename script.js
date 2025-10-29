
let collegesData = [];
let filteredColleges = [];
let currentPage = 'home';


const sampleColleges = [
    // Maharashtra
    {
        name: "Indian Institute of Technology Bombay",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Premier engineering institute known for excellence in technology and research. Established in 1958, IIT Bombay has consistently ranked among the top engineering colleges in India.",
        courses: [
            { name: "B.Tech Computer Science", fee: "₹2,50,000/year" },
            { name: "B.Tech Mechanical", fee: "₹2,50,000/year" },
            { name: "M.Tech", fee: "₹1,00,000/year" },
            { name: "MBA", fee: "₹15,00,000/year" }
        ],
        image: "IIT Bombay Campus"
    },
    {
        name: "University of Mumbai",
        city: "Mumbai",
        state: "Maharashtra",
        description: "One of India's oldest and premier universities offering diverse undergraduate and postgraduate programs across multiple disciplines.",
        courses: [
            { name: "B.Com", fee: "₹15,000/year" },
            { name: "B.Sc", fee: "₹20,000/year" },
            { name: "M.Com", fee: "₹25,000/year" },
            { name: "MBA", fee: "₹80,000/year" }
        ],
        image: "University of Mumbai Building"
    },
    {
        name: "St. Xavier's College Mumbai",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Prestigious autonomous college affiliated to University of Mumbai, known for academic excellence and holistic development.",
        courses: [
            { name: "B.Com", fee: "₹30,000/year" },
            { name: "B.A", fee: "₹25,000/year" },
            { name: "B.Sc", fee: "₹35,000/year" },
            { name: "M.Com", fee: "₹40,000/year" }
        ],
        image: "St. Xavier's College Campus"
    },
    {
        name: "Pune University",
        city: "Pune",
        state: "Maharashtra",
        description: "Leading state university in Maharashtra offering quality education across various fields with modern infrastructure.",
        courses: [
            { name: "B.E", fee: "₹80,000/year" },
            { name: "B.Com", fee: "₹12,000/year" },
            { name: "M.Tech", fee: "₹60,000/year" },
            { name: "MBA", fee: "₹1,20,000/year" }
        ],
        image: "Pune University Campus"
    },
    {
        name: "College of Engineering Pune",
        city: "Pune",
        state: "Maharashtra",
        description: "One of the oldest engineering colleges in India, established in 1854, known for quality technical education.",
        courses: [
            { name: "B.Tech Civil", fee: "₹1,00,000/year" },
            { name: "B.Tech IT", fee: "₹1,20,000/year" },
            { name: "M.Tech", fee: "₹80,000/year" }
        ],
        image: "COEP Building"
    },  {
        name: "K.J. Somaiya College of Engineering",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Premier engineering college established in 1983, known for excellent academic standards and industry partnerships with strong placement records.",
        courses: [
            { name: "B.Tech Computer", fee: "₹2,20,000/year" },
            { name: "B.Tech Electronics", fee: "₹2,10,000/year" },
            { name: "B.Tech Mechanical", fee: "₹2,00,000/year" },
            { name: "M.Tech", fee: "₹1,50,000/year" }
        ],
        image: "K.J. Somaiya Engineering Campus"
    },
    {
        name: "Mithibai College",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Prestigious college affiliated to University of Mumbai, offering diverse undergraduate and postgraduate programs with excellent faculty.",
        courses: [
            { name: "B.Com", fee: "₹28,000/year" },
            { name: "B.A", fee: "₹22,000/year" },
            { name: "B.Sc", fee: "₹32,000/year" },
            { name: "M.Com", fee: "₹35,000/year" }
        ],
        image: "Mithibai College Campus"
    },
    {
        name: "HR College of Commerce and Economics",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Leading commerce college known for academic excellence, modern infrastructure, and strong industry connections in business education.",
        courses: [
            { name: "B.Com", fee: "₹45,000/year" },
            { name: "BMS", fee: "₹50,000/year" },
            { name: "BAF", fee: "₹48,000/year" },
            { name: "M.Com", fee: "₹55,000/year" }
        ],
        image: "HR College Campus"
    },
    {
        name: "Jai Hind College",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Established in 1948, known for holistic education and cultural activities. Affiliated to University of Mumbai with excellent academic standards.",
        courses: [
            { name: "B.Com", fee: "₹26,000/year" },
            { name: "B.A", fee: "₹24,000/year" },
            { name: "B.Sc", fee: "₹30,000/year" },
            { name: "BMM", fee: "₹40,000/year" }
        ],
        image: "Jai Hind College Building"
    },
    {
        name: "Narsee Monjee Institute of Management Studies",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Premier management and engineering institute offering world-class education with strong industry partnerships and excellent placement records.",
        courses: [
            { name: "B.Tech", fee: "₹3,50,000/year" },
            { name: "MBA", fee: "₹20,00,000/year" },
            { name: "BBA", fee: "₹4,50,000/year" },
            { name: "B.Com", fee: "₹2,80,000/year" }
        ],
        image: "NMIMS Campus"
    },
    {
        name: "Wilson College",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Historic college established in 1832, one of the oldest colleges in Mumbai offering quality education in arts and sciences.",
        courses: [
            { name: "B.A", fee: "₹18,000/year" },
            { name: "B.Sc", fee: "₹22,000/year" },
            { name: "B.Com", fee: "₹20,000/year" },
            { name: "M.A", fee: "₹25,000/year" }
        ],
        image: "Wilson College Historic Building"
    },
    {
        name: "Ruia College",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Renowned autonomous college affiliated to University of Mumbai, known for excellence in sciences and research opportunities.",
        courses: [
            { name: "B.Sc", fee: "₹35,000/year" },
            { name: "B.Com", fee: "₹30,000/year" },
            { name: "M.Sc", fee: "₹40,000/year" },
            { name: "B.A", fee: "₹25,000/year" }
        ],
        image: "Ruia College Campus"
    },
    {
        name: "Sydenham College of Commerce and Economics",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Premier commerce college established in 1913, known for academic excellence and strong alumni network in business and finance sectors.",
        courses: [
            { name: "B.Com", fee: "₹32,000/year" },
            { name: "BMS", fee: "₹38,000/year" },
            { name: "M.Com", fee: "₹42,000/year" },
            { name: "BAF", fee: "₹36,000/year" }
        ],
        image: "Sydenham College Building"
    },
    {
        name: "KC College",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Kirti M. Doongursee College established in 1954, offering diverse programs with focus on holistic development and academic excellence.",
        courses: [
            { name: "B.Com", fee: "₹24,000/year" },
            { name: "B.A", fee: "₹20,000/year" },
            { name: "B.Sc", fee: "₹28,000/year" },
            { name: "BMS", fee: "₹35,000/year" }
        ],
        image: "KC College Campus"
    },
    {
        name: "Sophia College for Women",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Premier women's college established in 1941, known for empowering women through quality education and holistic development programs.",
        courses: [
            { name: "B.A", fee: "₹30,000/year" },
            { name: "B.Com", fee: "₹35,000/year" },
            { name: "B.Sc", fee: "₹38,000/year" },
            { name: "M.A", fee: "₹40,000/year" }
        ],
        image: "Sophia College Campus"
    },
    {
        name: "Ramnarain Ruia Autonomous College",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Autonomous college known for research and innovation in sciences, offering quality education with modern laboratory facilities.",
        courses: [
            { name: "B.Sc Biotechnology", fee: "₹45,000/year" },
            { name: "B.Sc Chemistry", fee: "₹40,000/year" },
            { name: "B.Sc Physics", fee: "₹38,000/year" },
            { name: "M.Sc", fee: "₹50,000/year" }
        ],
        image: "Ruia Autonomous College"
    },
    {
        name: "Poddar College of Commerce and Economics",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Established college known for commerce education, offering comprehensive programs with focus on practical learning and skill development.",
        courses: [
            { name: "B.Com", fee: "₹22,000/year" },
            { name: "BMS", fee: "₹28,000/year" },
            { name: "BAF", fee: "₹26,000/year" },
            { name: "M.Com", fee: "₹30,000/year" }
        ],
        image: "Poddar College Building"
    },
    {
        name: "Thakur College of Engineering and Technology",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Modern engineering college established in 1999, known for quality technical education and strong industry partnerships.",
        courses: [
            { name: "B.Tech Computer", fee: "₹1,80,000/year" },
            { name: "B.Tech Electronics", fee: "₹1,70,000/year" },
            { name: "B.Tech Mechanical", fee: "₹1,65,000/year" },
            { name: "M.Tech", fee: "₹1,20,000/year" }
        ],
        image: "Thakur Engineering Campus"
    },
    {
        name: "D.G. Ruparel College",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Established in 1964, offering diverse undergraduate and postgraduate programs with emphasis on academic excellence and student development.",
        courses: [
            { name: "B.Com", fee: "₹25,000/year" },
            { name: "B.A", fee: "₹21,000/year" },
            { name: "B.Sc", fee: "₹29,000/year" },
            { name: "BMS", fee: "₹33,000/year" }
        ],
        image: "D.G. Ruparel College"
    },
    {
        name: "Kishinchand Chellaram College",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Multi-faculty college offering undergraduate and postgraduate programs with modern infrastructure and experienced faculty members.",
        courses: [
            { name: "B.Com", fee: "₹27,000/year" },
            { name: "B.A", fee: "₹23,000/year" },
            { name: "B.Sc", fee: "₹31,000/year" },
            { name: "M.Com", fee: "₹35,000/year" }
        ],
        image: "KC College Mumbai"
    },
    {
        name: "Vivek College of Commerce",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Commerce college known for quality education in business studies, offering comprehensive programs with industry exposure.",
        courses: [
            { name: "B.Com", fee: "₹20,000/year" },
            { name: "BMS", fee: "₹25,000/year" },
            { name: "BAF", fee: "₹24,000/year" },
            { name: "M.Com", fee: "₹28,000/year" }
        ],
        image: "Vivek College Campus"
    },
    {
        name: "Kelkar College",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Established college offering arts, commerce, and science programs with focus on academic excellence and cultural development.",
        courses: [
            { name: "B.A", fee: "₹19,000/year" },
            { name: "B.Com", fee: "₹22,000/year" },
            { name: "B.Sc", fee: "₹26,000/year" },
            { name: "M.A", fee: "₹24,000/year" }
        ],
        image: "Kelkar College Building"
    },
    {
        name: "Sathaye College",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Multi-disciplinary college offering undergraduate and postgraduate programs with modern facilities and experienced faculty.",
        courses: [
            { name: "B.Com", fee: "₹23,000/year" },
            { name: "B.A", fee: "₹20,000/year" },
            { name: "B.Sc", fee: "₹27,000/year" },
            { name: "BMS", fee: "₹30,000/year" }
        ],
        image: "Sathaye College Campus"
    },
    {
        name: "SIES College of Management Studies",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Management college known for business education and MBA programs with strong industry connections and placement support.",
        courses: [
            { name: "MBA", fee: "₹4,50,000/year" },
            { name: "BMS", fee: "₹85,000/year" },
            { name: "M.Com", fee: "₹90,000/year" },
            { name: "PGDM", fee: "₹5,00,000/year" }
        ],
        image: "SIES Management Campus"
    },
    {
        name: "Mumbai Educational Trust Institute of Computer Technology",
        city: "Mumbai",
        state: "Maharashtra",
        description: "Premier computer science and IT college established in 1983, known for excellence in technology education and research.",
        courses: [
            { name: "B.Tech Computer", fee: "₹1,95,000/year" },
            { name: "B.Tech IT", fee: "₹1,90,000/year" },
            { name: "M.Tech", fee: "₹1,40,000/year" },
            { name: "MCA", fee: "₹1,20,000/year" }
        ],
        image: "MET-ICT Campus"
    },

    // Karnataka
    {
        name: "Indian Institute of Science Bangalore",
        city: "Bangalore",
        state: "Karnataka",
        description: "India's premier institute for advanced scientific and technological research and education.",
        courses: [
            { name: "B.S Research", fee: "₹2,00,000/year" },
            { name: "M.Tech", fee: "₹1,50,000/year" },
            { name: "PhD", fee: "₹50,000/year" }
        ],
        image: "IISc Bangalore Campus"
    },
    {
        name: "National Institute of Technology Karnataka",
        city: "Surathkal",
        state: "Karnataka",
        description: "Premier technical institution known for engineering excellence and research innovation.",
        courses: [
            { name: "B.Tech CSE", fee: "₹1,80,000/year" },
            { name: "B.Tech ECE", fee: "₹1,80,000/year" },
            { name: "M.Tech", fee: "₹90,000/year" }
        ],
        image: "NITK Campus"
    },
    {
        name: "Christ University",
        city: "Bangalore",
        state: "Karnataka",
        description: "Prestigious private university offering diverse programs with emphasis on holistic education and research.",
        courses: [
            { name: "B.Com", fee: "₹1,20,000/year" },
            { name: "BBA", fee: "₹1,50,000/year" },
            { name: "MBA", fee: "₹8,00,000/year" },
            { name: "B.Tech", fee: "₹2,50,000/year" }
        ],
        image: "Christ University Building"
    },
    {
        name: "Bangalore University",
        city: "Bangalore",
        state: "Karnataka",
        description: "State university established in 1964, offering diverse undergraduate and postgraduate programs across various disciplines.",
        courses: [
            { name: "B.A", fee: "₹15,000/year" },
            { name: "B.Com", fee: "₹18,000/year" },
            { name: "B.Sc", fee: "₹22,000/year" },
            { name: "M.A", fee: "₹20,000/year" },
            { name: "MBA", fee: "₹85,000/year" }
        ],
        image: "Bangalore University Campus"
    },
    {
        name: "Visvesvaraya Technological University",
        city: "Bangalore",
        state: "Karnataka",
        description: "Premier technological university established in 1998, affiliating engineering colleges across Karnataka.",
        courses: [
            { name: "B.E Computer Science", fee: "₹1,20,000/year" },
            { name: "B.E Mechanical", fee: "₹1,00,000/year" },
            { name: "B.E Electronics", fee: "₹1,10,000/year" },
            { name: "M.Tech", fee: "₹80,000/year" }
        ],
        image: "VTU Campus"
    },
    {
        name: "RV College of Engineering",
        city: "Bangalore",
        state: "Karnataka",
        description: "Premier private engineering college established in 1963, known for academic excellence and industry connections.",
        courses: [
            { name: "B.E Computer Science", fee: "₹2,80,000/year" },
            { name: "B.E Electronics", fee: "₹2,60,000/year" },
            { name: "B.E Mechanical", fee: "₹2,50,000/year" },
            { name: "M.Tech", fee: "₹1,80,000/year" }
        ],
        image: "RVCE Campus"
    },
    {
        name: "BMS College of Engineering",
        city: "Bangalore",
        state: "Karnataka",
        description: "Autonomous engineering college established in 1946, known for quality technical education and research.",
        courses: [
            { name: "B.E Computer Science", fee: "₹2,50,000/year" },
            { name: "B.E Information Science", fee: "₹2,40,000/year" },
            { name: "B.E Civil", fee: "₹2,20,000/year" },
            { name: "M.Tech", fee: "₹1,50,000/year" }
        ],
        image: "BMSCE Campus"
    },
    {
        name: "PES University",
        city: "Bangalore",
        state: "Karnataka",
        description: "Private university established in 2013, known for engineering, management, and research programs.",
        courses: [
            { name: "B.Tech Computer Science", fee: "₹3,50,000/year" },
            { name: "B.Tech Electronics", fee: "₹3,20,000/year" },
            { name: "MBA", fee: "₹8,50,000/year" },
            { name: "M.Tech", fee: "₹2,50,000/year" }
        ],
        image: "PES University Campus"
    },
    {
        name: "MS Ramaiah Institute of Technology",
        city: "Bangalore",
        state: "Karnataka",
        description: "Autonomous engineering college under VTU, established in 1962, known for quality technical education.",
        courses: [
            { name: "B.E Computer Science", fee: "₹2,70,000/year" },
            { name: "B.E Electronics", fee: "₹2,50,000/year" },
            { name: "B.E Mechanical", fee: "₹2,40,000/year" },
            { name: "M.Tech", fee: "₹1,70,000/year" }
        ],
        image: "MSRIT Campus"
    },
    {
        name: "Dayananda Sagar College of Engineering",
        city: "Bangalore",
        state: "Karnataka",
        description: "Private engineering college established in 1979, offering quality technical education with modern facilities.",
        courses: [
            { name: "B.E Computer Science", fee: "₹2,20,000/year" },
            { name: "B.E Information Science", fee: "₹2,10,000/year" },
            { name: "B.E Civil", fee: "₹2,00,000/year" },
            { name: "M.Tech", fee: "₹1,40,000/year" }
        ],
        image: "DSCE Campus"
    },
    {
        name: "New Horizon College of Engineering",
        city: "Bangalore",
        state: "Karnataka",
        description: "Private engineering college established in 2001, known for industry-oriented programs and placements.",
        courses: [
            { name: "B.E Computer Science", fee: "₹2,00,000/year" },
            { name: "B.E Electronics", fee: "₹1,90,000/year" },
            { name: "B.E Mechanical", fee: "₹1,80,000/year" },
            { name: "MBA", fee: "₹3,50,000/year" }
        ],
        image: "NHCE Campus"
    },
    {
        name: "Bangalore Institute of Technology",
        city: "Bangalore",
        state: "Karnataka",
        description: "Government engineering college established in 1979, affiliated to VTU, known for quality education at affordable fees.",
        courses: [
            { name: "B.E Computer Science", fee: "₹80,000/year" },
            { name: "B.E Electronics", fee: "₹75,000/year" },
            { name: "B.E Mechanical", fee: "₹70,000/year" },
            { name: "M.Tech", fee: "₹60,000/year" }
        ],
        image: "BIT Campus"
    },
    {
        name: "St. Joseph's College Bangalore",
        city: "Bangalore",
        state: "Karnataka",
        description: "Autonomous Jesuit college established in 1882, known for academic excellence in arts, science, and commerce.",
        courses: [
            { name: "B.Com", fee: "₹85,000/year" },
            { name: "B.A", fee: "₹75,000/year" },
            { name: "B.Sc", fee: "₹90,000/year" },
            { name: "BBA", fee: "₹1,20,000/year" },
            { name: "M.Com", fee: "₹95,000/year" }
        ],
        image: "St. Joseph's College Campus"
    },
    {
        name: "Mount Carmel College",
        city: "Bangalore",
        state: "Karnataka",
        description: "Autonomous women's college established in 1948, known for academic excellence and holistic development.",
        courses: [
            { name: "B.A", fee: "₹70,000/year" },
            { name: "B.Com", fee: "₹80,000/year" },
            { name: "B.Sc", fee: "₹85,000/year" },
            { name: "BBA", fee: "₹1,10,000/year" }
        ],
        image: "Mount Carmel College Campus"
    },
    {
        name: "Stella Maris College",
        city: "Bangalore",
        state: "Karnataka",
        description: "Women's college established in 1954, offering undergraduate and postgraduate programs in various disciplines.",
        courses: [
            { name: "B.A", fee: "₹65,000/year" },
            { name: "B.Com", fee: "₹75,000/year" },
            { name: "B.Sc", fee: "₹80,000/year" },
            { name: "M.A", fee: "₹70,000/year" }
        ],
        image: "Stella Maris College Campus"
    },
    {
        name: "Indian Institute of Management Bangalore",
        city: "Bangalore",
        state: "Karnataka",
        description: "Premier management institute established in 1973, consistently ranked among top B-schools in India.",
        courses: [
            { name: "MBA", fee: "₹23,00,000/year" },
            { name: "Executive MBA", fee: "₹25,00,000/year" },
            { name: "PhD", fee: "₹3,00,000/year" }
        ],
        image: "IIM Bangalore Campus"
    },
    {
        name: "National Law School of India University",
        city: "Bangalore",
        state: "Karnataka",
        description: "Premier law university established in 1987, consistently ranked as India's top law school.",
        courses: [
            { name: "B.A LL.B (Hons)", fee: "₹2,50,000/year" },
            { name: "LL.M", fee: "₹2,00,000/year" },
            { name: "PhD", fee: "₹1,00,000/year" }
        ],
        image: "NLSIU Campus"
    },
    {
        name: "National Institute of Fashion Technology",
        city: "Bangalore",
        state: "Karnataka",
        description: "Premier fashion and design institute offering undergraduate and postgraduate programs in fashion technology.",
        courses: [
            { name: "B.Des Fashion Design", fee: "₹2,50,000/year" },
            { name: "B.FTech", fee: "₹2,20,000/year" },
            { name: "M.Des", fee: "₹2,80,000/year" },
            { name: "MBA Fashion Management", fee: "₹4,50,000/year" }
        ],
        image: "NIFT Bangalore Campus"
    },
    {
        name: "Jain University",
        city: "Bangalore",
        state: "Karnataka",
        description: "Private deemed university established in 2009, offering diverse programs across multiple disciplines.",
        courses: [
            { name: "B.Tech", fee: "₹2,80,000/year" },
            { name: "BBA", fee: "₹1,80,000/year" },
            { name: "B.Com", fee: "₹1,20,000/year" },
            { name: "MBA", fee: "₹4,50,000/year" }
        ],
        image: "Jain University Campus"
    },
    {
        name: "CMR Institute of Technology",
        city: "Bangalore",
        state: "Karnataka",
        description: "Private engineering college established in 2000, known for quality technical education and industry partnerships.",
        courses: [
            { name: "B.E Computer Science", fee: "₹2,10,000/year" },
            { name: "B.E Electronics", fee: "₹1,95,000/year" },
            { name: "B.E Civil", fee: "₹1,80,000/year" },
            { name: "M.Tech", fee: "₹1,30,000/year" }
        ],
        image: "CMRIT Campus"
    },
    {
        name: "Reva University",
        city: "Bangalore",
        state: "Karnataka",
        description: "Private university established in 2012, offering multidisciplinary programs with modern infrastructure.",
        courses: [
            { name: "B.Tech", fee: "₹2,50,000/year" },
            { name: "BBA", fee: "₹1,50,000/year" },
            { name: "B.Arch", fee: "₹2,80,000/year" },
            { name: "MBA", fee: "₹3,80,000/year" }
        ],
        image: "Reva University Campus"
    },
    {
        name: "Alliance University",
        city: "Bangalore",
        state: "Karnataka",
        description: "Private university established in 2010, known for business, engineering, and law programs.",
        courses: [
            { name: "B.Tech", fee: "₹3,20,000/year" },
            { name: "BBA", fee: "₹2,80,000/year" },
            { name: "B.A LL.B", fee: "₹3,50,000/year" },
            { name: "MBA", fee: "₹6,50,000/year" }
        ],
        image: "Alliance University Campus"
    },
    {
        name: "Azim Premji University",
        city: "Bangalore",
        state: "Karnataka",
        description: "Private university established in 2010, focusing on education, development, and sustainability.",
        courses: [
            { name: "B.A", fee: "₹4,50,000/year" },
            { name: "B.Sc", fee: "₹4,80,000/year" },
            { name: "M.A Education", fee: "₹2,50,000/year" },
            { name: "M.A Development", fee: "₹2,80,000/year" }
        ],
        image: "Azim Premji University Campus"
    },
    {
        name: "JSS Medical College",
        city: "Bangalore",
        state: "Karnataka",
        description: "Private medical college established in 1996, known for quality medical education and healthcare services.",
        courses: [
            { name: "MBBS", fee: "₹18,00,000/year" },
            { name: "MD", fee: "₹25,00,000/year" },
            { name: "MS", fee: "₹25,00,000/year" },
            { name: "B.Sc Nursing", fee: "₹2,00,000/year" }
        ],
        image: "JSS Medical College Campus"
    },
    {
        name: "Kempegowda Institute of Medical Sciences",
        city: "Bangalore",
        state: "Karnataka",
        description: "Government medical college established in 1973, providing quality medical education at affordable fees.",
        courses: [
            { name: "MBBS", fee: "₹50,000/year" },
            { name: "MD", fee: "₹1,00,000/year" },
            { name: "MS", fee: "₹1,00,000/year" },
            { name: "B.Sc Nursing", fee: "₹30,000/year" }
        ],
        image: "KIMS Hospital Campus"
    },
    {
        name: "Bangalore Medical College",
        city: "Bangalore",
        state: "Karnataka",
        description: "Government medical college established in 1955, one of the premier medical institutions in South India.",
        courses: [
            { name: "MBBS", fee: "₹40,000/year" },
            { name: "MD", fee: "₹80,000/year" },
            { name: "MS", fee: "₹80,000/year" },
            { name: "B.Sc Nursing", fee: "₹25,000/year" }
        ],
        image: "BMC Campus"
    },
    {
        name: "Indian Statistical Institute Bangalore",
        city: "Bangalore",
        state: "Karnataka",
        description: "Premier institute for statistical and mathematical sciences, established in 1996.",
        courses: [
            { name: "B.Math", fee: "₹15,000/year" },
            { name: "M.Stat", fee: "₹20,000/year" },
            { name: "M.Tech Computer Science", fee: "₹50,000/year" },
            { name: "PhD", fee: "₹25,000/year" }
        ],
        image: "ISI Bangalore Campus"
    },
    {
        name: "International Institute of Information Technology Bangalore",
        city: "Bangalore",
        state: "Karnataka",
        description: "Private institute established in 1999, known for IT and computer science programs.",
        courses: [
            { name: "B.Tech Computer Science", fee: "₹5,00,000/year" },
            { name: "M.Tech", fee: "₹3,50,000/year" },
            { name: "MS by Research", fee: "₹2,80,000/year" },
            { name: "PhD", fee: "₹1,50,000/year" }
        ],
        image: "IIIT Bangalore Campus"
    },
    // Delhi

    {
        name: "University of Delhi",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Premier central university offering diverse undergraduate and postgraduate programs with excellent faculty.",
        courses: [
            { name: "B.A Honours", fee: "₹18,000/year" },
            { name: "B.Com Honours", fee: "₹20,000/year" },
            { name: "B.Sc Honours", fee: "₹25,000/year" },
            { name: "M.A", fee: "₹15,000/year" }
        ],
        image: "Delhi University Campus"
    },
    {
        name: "Jawaharlal Nehru University",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Leading public university known for social sciences, languages, and research excellence.",
        courses: [
            { name: "B.A", fee: "₹300/year" },
            { name: "M.A", fee: "₹400/year" },
            { name: "M.Phil", fee: "₹500/year" },
            { name: "Ph.D", fee: "₹600/year" }
        ],
        image: "JNU Campus"
    },
    {
        name: "Indian Institute of Technology Delhi",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Premier technical institute offering engineering, technology, and research programs.",
        courses: [
            { name: "B.Tech", fee: "₹2,50,000/year" },
            { name: "M.Tech", fee: "₹50,000/year" },
            { name: "MBA", fee: "₹6,00,000/year" },
            { name: "Ph.D", fee: "₹25,000/year" }
        ],
        image: "IIT Delhi Campus"
    },
    {
        name: "All India Institute of Medical Sciences",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "India's premier medical institute offering medical education and healthcare services.",
        courses: [
            { name: "MBBS", fee: "₹1,390/year" },
            { name: "MD", fee: "₹4,000/year" },
            { name: "MS", fee: "₹4,000/year" },
            { name: "B.Sc Nursing", fee: "₹3,000/year" }
        ],
        image: "AIIMS Delhi Campus"
    },
    {
        name: "Guru Gobind Singh Indraprastha University",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "State university focusing on professional education and technical programs.",
        courses: [
            { name: "B.Tech", fee: "₹1,40,000/year" },
            { name: "MBA", fee: "₹2,75,000/year" },
            { name: "BBA", fee: "₹85,000/year" },
            { name: "M.Tech", fee: "₹1,20,000/year" }
        ],
        image: "GGSIPU Campus"
    },
    {
        name: "Jamia Millia Islamia",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Central university offering diverse programs in arts, sciences, engineering, and humanities.",
        courses: [
            { name: "B.A", fee: "₹7,290/year" },
            { name: "B.Tech", fee: "₹56,400/year" },
            { name: "MBA", fee: "₹19,000/year" },
            { name: "M.A", fee: "₹5,315/year" }
        ],
        image: "Jamia Campus"
    },
    {
        name: "Delhi Technological University",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Premier technical university offering engineering and technology programs.",
        courses: [
            { name: "B.Tech", fee: "₹1,50,000/year" },
            { name: "M.Tech", fee: "₹75,000/year" },
            { name: "MBA", fee: "₹2,00,000/year" },
            { name: "Ph.D", fee: "₹25,000/year" }
        ],
        image: "DTU Campus"
    },
    {
        name: "Netaji Subhas University of Technology",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "State technical university offering engineering and applied sciences programs.",
        courses: [
            { name: "B.Tech", fee: "₹1,20,000/year" },
            { name: "M.Tech", fee: "₹60,000/year" },
            { name: "BCA", fee: "₹45,000/year" },
            { name: "MCA", fee: "₹50,000/year" }
        ],
        image: "NSUT Campus"
    },
    {
        name: "Lady Shri Ram College for Women",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Premier women's college affiliated to University of Delhi, known for academic excellence.",
        courses: [
            { name: "B.A Honours", fee: "₹18,000/year" },
            { name: "B.Com Honours", fee: "₹20,000/year" },
            { name: "B.Sc Honours", fee: "₹25,000/year" },
            { name: "B.El.Ed", fee: "₹30,000/year" }
        ],
        image: "LSR College Campus"
    },
    {
        name: "St. Stephen's College",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Prestigious Christian college affiliated to University of Delhi with rich heritage.",
        courses: [
            { name: "B.A Honours", fee: "₹35,000/year" },
            { name: "B.Sc Honours", fee: "₹40,000/year" },
            { name: "B.Com Honours", fee: "₹35,000/year" },
            { name: "M.A", fee: "₹25,000/year" }
        ],
        image: "St. Stephen's College Campus"
    },
    {
        name: "Hindu College",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "One of the oldest and most prestigious colleges of University of Delhi.",
        courses: [
            { name: "B.A Honours", fee: "₹18,000/year" },
            { name: "B.Com Honours", fee: "₹20,000/year" },
            { name: "B.Sc Honours", fee: "₹25,000/year" },
            { name: "B.A Programme", fee: "₹15,000/year" }
        ],
        image: "Hindu College Campus"
    },
    {
        name: "Miranda House",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Premier women's college of University of Delhi known for academic excellence.",
        courses: [
            { name: "B.A Honours", fee: "₹18,000/year" },
            { name: "B.Com Honours", fee: "₹20,000/year" },
            { name: "B.Sc Honours", fee: "₹25,000/year" },
            { name: "M.A", fee: "₹15,000/year" }
        ],
        image: "Miranda House Campus"
    },
    {
        name: "Hansraj College",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "DAV college affiliated to University of Delhi offering undergraduate and postgraduate programs.",
        courses: [
            { name: "B.A Honours", fee: "₹18,000/year" },
            { name: "B.Com Honours", fee: "₹20,000/year" },
            { name: "B.Sc Honours", fee: "₹25,000/year" },
            { name: "B.A Programme", fee: "₹15,000/year" }
        ],
        image: "Hansraj College Campus"
    },
    {
        name: "Shri Ram College of Commerce",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Premier commerce college of University of Delhi known for business education.",
        courses: [
            { name: "B.Com Honours", fee: "₹20,000/year" },
            { name: "B.A Honours Economics", fee: "₹18,000/year" },
            { name: "M.Com", fee: "₹15,000/year" },
            { name: "B.A Programme", fee: "₹15,000/year" }
        ],
        image: "SRCC Campus"
    },
    {
        name: "Kirori Mal College",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "One of the oldest colleges of University of Delhi offering diverse undergraduate programs.",
        courses: [
            { name: "B.A Honours", fee: "₹18,000/year" },
            { name: "B.Com Honours", fee: "₹20,000/year" },
            { name: "B.Sc Honours", fee: "₹25,000/year" },
            { name: "B.A Programme", fee: "₹15,000/year" }
        ],
        image: "Kirori Mal College Campus"
    },
    {
        name: "Ramjas College",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Constituent college of University of Delhi known for academic excellence and cultural activities.",
        courses: [
            { name: "B.A Honours", fee: "₹18,000/year" },
            { name: "B.Com Honours", fee: "₹20,000/year" },
            { name: "B.Sc Honours", fee: "₹25,000/year" },
            { name: "M.A", fee: "₹15,000/year" }
        ],
        image: "Ramjas College Campus"
    },
    {
        name: "Gargi College",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Women's college affiliated to University of Delhi offering undergraduate and postgraduate programs.",
        courses: [
            { name: "B.A Honours", fee: "₹18,000/year" },
            { name: "B.Com Honours", fee: "₹20,000/year" },
            { name: "B.Sc Honours", fee: "₹25,000/year" },
            { name: "M.A", fee: "₹15,000/year" }
        ],
        image: "Gargi College Campus"
    },
    {
        name: "Indira Gandhi National Open University",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "India's largest open university offering distance education programs.",
        courses: [
            { name: "B.A", fee: "₹7,200/year" },
            { name: "B.Com", fee: "₹8,100/year" },
            { name: "MBA", fee: "₹31,500/year" },
            { name: "M.A", fee: "₹5,100/year" }
        ],
        image: "IGNOU Campus"
    },
    {
        name: "National Law University Delhi",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Premier law university offering undergraduate and postgraduate law programs.",
        courses: [
            { name: "B.A LL.B", fee: "₹2,00,000/year" },
            { name: "LL.M", fee: "₹1,50,000/year" },
            { name: "Ph.D", fee: "₹50,000/year" },
            { name: "B.A LL.B (Hons)", fee: "₹2,20,000/year" }
        ],
        image: "NLU Delhi Campus"
    },
    {
        name: "Bharati Vidyapeeth University",
        city: "Delhi",
        state: "The Government of NCT of Delhi",
        description: "Private deemed university offering diverse undergraduate and postgraduate programs.",
        courses: [
            { name: "B.Tech", fee: "₹2,50,000/year" },
            { name: "MBBS", fee: "₹18,00,000/year" },
            { name: "MBA", fee: "₹3,50,000/year" },
            { name: "B.Pharma", fee: "₹1,80,000/year" }
        ],
        image: "Bharati Vidyapeeth Campus"
    },
    // Tamil Nadu
    {
        name: "Indian Institute of Technology Madras",
        city: "Chennai",
        state: "Tamil Nadu",
        description: "Premier engineering and technology institute with strong industry connections and research facilities.",
        courses: [
            { name: "B.Tech", fee: "₹2,50,000/year" },
            { name: "M.Tech", fee: "₹1,00,000/year" },
            { name: "MBA", fee: "₹10,00,000/year" },
            { name: "PhD", fee: "₹50,000/year" }
        ],
        image: "IIT Madras Campus"
    },
    {
        name: "University of Madras",
        city: "Chennai",
        state: "Tamil Nadu",
        description: "One of India's oldest universities, established in 1857, offering diverse academic programs.",
        courses: [
            { name: "B.A", fee: "₹8,000/year" },
            { name: "B.Com", fee: "₹10,000/year" },
            { name: "M.A", fee: "₹12,000/year" },
            { name: "MBA", fee: "₹60,000/year" }
        ],
        image: "Madras University Building"
    },
    {
        name: "Vellore Institute of Technology",
        city: "Vellore",
        state: "Tamil Nadu",
        description: "Leading private university known for engineering, technology, and innovation with excellent placement records.",
        courses: [
            { name: "B.Tech CSE", fee: "₹1,98,000/year" },
            { name: "B.Tech ECE", fee: "₹1,76,000/year" },
            { name: "MBA", fee: "₹5,95,000/year" },
            { name: "M.Tech", fee: "₹1,50,000/year" }
        ],
        image: "VIT Campus"
    },
    // West Bengal
    {
        name: "University of Calcutta",
        city: "Kolkata",
        state: "West Bengal",
        description: "Historic university established in 1857, known for arts, sciences, and research excellence.",
        courses: [
            { name: "B.A", fee: "₹5,000/year" },
            { name: "B.Sc", fee: "₹8,000/year" },
            { name: "M.A", fee: "₹7,000/year" },
            { name: "M.Sc", fee: "₹10,000/year" }
        ],
        image: "Calcutta University"
    },
    {
        name: "Jadavpur University",
        city: "Kolkata",
        state: "West Bengal",
        description: "Premier state university known for engineering, arts, and sciences with strong research focus.",
        courses: [
            { name: "B.E", fee: "₹4,000/year" },
            { name: "B.A", fee: "₹2,000/year" },
            { name: "M.Tech", fee: "₹6,000/year" },
            { name: "MBA", fee: "₹80,000/year" }
        ],
        image: "Jadavpur University Campus"
    },
    // Uttar Pradesh
    {
        name: "Banaras Hindu University",
        city: "Varanasi",
        state: "Uttar Pradesh",
        description: "Central university established in 1916, offering comprehensive education in various disciplines.",
        courses: [
            { name: "B.A", fee: "₹3,000/year" },
            { name: "B.Tech", fee: "₹80,000/year" },
            { name: "MBBS", fee: "₹40,000/year" },
            { name: "MBA", fee: "₹1,20,000/year" }
        ],
        image: "BHU Campus"
    },
    {
        name: "Indian Institute of Technology Kanpur",
        city: "Kanpur",
        state: "Uttar Pradesh",
        description: "Top engineering institute known for academic excellence and research innovation.",
        courses: [
            { name: "B.Tech", fee: "₹2,50,000/year" },
            { name: "M.Tech", fee: "₹1,00,000/year" },
            { name: "MBA", fee: "₹8,00,000/year" }
        ],
        image: "IIT Kanpur Campus"
    },
    {
        name: "Lucknow University",
        city: "Lucknow",
        state: "Uttar Pradesh",
        description: "State university offering diverse programs with focus on quality education and research.",
        courses: [
            { name: "B.A", fee: "₹4,500/year" },
            { name: "B.Com", fee: "₹5,000/year" },
            { name: "M.A", fee: "₹6,000/year" },
            { name: "MBA", fee: "₹45,000/year" }
        ],
        image: "Lucknow University"
    },
    // Jharkhand - Ranchi Colleges
    {
        name: "Ranchi University",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Established in 1960, Ranchi University is one of the leading state universities in Jharkhand offering diverse undergraduate and postgraduate programs.",
        courses: [
            { name: "B.A", fee: "₹8,000/year" },
            { name: "B.Sc", fee: "₹12,000/year" },
            { name: "B.Com", fee: "₹10,000/year" },
            { name: "M.A", fee: "₹15,000/year" },
            { name: "M.Sc", fee: "₹18,000/year" }
        ],
        image: "Ranchi University Campus"
    },
    {
        name: "Birla Institute of Technology Ranchi",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Premier private engineering institute established in 1955, known for excellence in technical education and research with strong industry connections.",
        courses: [
            { name: "B.Tech Computer Science", fee: "₹3,20,000/year" },
            { name: "B.Tech Electronics", fee: "₹3,00,000/year" },
            { name: "B.Tech Mechanical", fee: "₹2,95,000/year" },
            { name: "MBA", fee: "₹8,50,000/year" },
            { name: "M.Tech", fee: "₹2,80,000/year" }
        ],
        image: "BIT Ranchi Campus"
    },
    {
        name: "National Institute of Technology Ranchi",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Premier technical institution under the Ministry of Education, Government of India, offering quality engineering education and research.",
        courses: [
            { name: "B.Tech Computer Science", fee: "₹1,80,000/year" },
            { name: "B.Tech Civil Engineering", fee: "₹1,80,000/year" },
            { name: "B.Tech Electrical", fee: "₹1,80,000/year" },
            { name: "M.Tech", fee: "₹90,000/year" },
            { name: "PhD", fee: "₹50,000/year" }
        ],
        image: "NIT Ranchi Campus"
    },
    {
        name: "Ranchi Institute of Medical Sciences",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Premier medical college and hospital established in 1960, providing quality medical education and healthcare services.",
        courses: [
            { name: "MBBS", fee: "₹1,50,000/year" },
            { name: "MD", fee: "₹2,00,000/year" },
            { name: "MS", fee: "₹2,00,000/year" },
            { name: "B.Sc Nursing", fee: "₹80,000/year" }
        ],
        image: "RIMS Hospital Campus"
    },
    {
        name: "St. Xavier's College Ranchi",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Prestigious Jesuit college established in 1944, affiliated to Ranchi University, known for holistic education and academic excellence.",
        courses: [
            { name: "B.A", fee: "₹25,000/year" },
            { name: "B.Com", fee: "₹30,000/year" },
            { name: "B.Sc", fee: "₹35,000/year" },
            { name: "BBA", fee: "₹80,000/year" },
            { name: "BCA", fee: "₹60,000/year" }
        ],
        image: "St. Xavier's College Ranchi"
    },
    {
        name: "Xavier Labour Relations Institute",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Premier management institute established in 1955, specializing in human resource management and industrial relations.",
        courses: [
            { name: "PGDM", fee: "₹12,00,000/year" },
            { name: "PGDM Rural Management", fee: "₹8,00,000/year" },
            { name: "Fellowship Programme", fee: "₹3,00,000/year" }
        ],
        image: "XLRI Jamshedpur Campus"
    },
    {
        name: "Ranchi Women's College",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Leading women's college established in 1957, affiliated to Ranchi University, empowering women through quality education.",
        courses: [
            { name: "B.A", fee: "₹12,000/year" },
            { name: "B.Com", fee: "₹15,000/year" },
            { name: "B.Sc", fee: "₹18,000/year" },
            { name: "M.A", fee: "₹20,000/year" }
        ],
        image: "Ranchi Women's College"
    },
    {
        name: "Doranda College",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Historic college established in 1951, affiliated to Ranchi University, offering various undergraduate and postgraduate programs.",
        courses: [
            { name: "B.A", fee: "₹10,000/year" },
            { name: "B.Com", fee: "₹12,000/year" },
            { name: "B.Sc", fee: "₹15,000/year" },
            { name: "M.A", fee: "₹18,000/year" }
        ],
        image: "Doranda College Campus"
    },
    {
        name: "Gossner College",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Christian college established in 1955, affiliated to Ranchi University, known for quality education and cultural diversity.",
        courses: [
            { name: "B.A", fee: "₹15,000/year" },
            { name: "B.Com", fee: "₹18,000/year" },
            { name: "B.Sc", fee: "₹20,000/year" },
            { name: "BCA", fee: "₹45,000/year" }
        ],
        image: "Gossner College Ranchi"
    },
    {
        name: "Marwari College",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Established college affiliated to Ranchi University, offering various undergraduate and postgraduate programs with modern facilities.",
        courses: [
            { name: "B.A", fee: "₹12,000/year" },
            { name: "B.Com", fee: "₹15,000/year" },
            { name: "B.Sc", fee: "₹18,000/year" },
            { name: "BBA", fee: "₹60,000/year" }
        ],
        image: "Marwari College Campus"
    },
    {
        name: "Radha Govind University",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Private university offering diverse programs in engineering, management, law, and other disciplines with modern infrastructure.",
        courses: [
            { name: "B.Tech", fee: "₹1,80,000/year" },
            { name: "BBA", fee: "₹80,000/year" },
            { name: "LLB", fee: "₹60,000/year" },
            { name: "MBA", fee: "₹2,50,000/year" }
        ],
        image: "RGU Ranchi Campus"
    },
    {
        name: "Usha Martin University",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Private university established in 2012, offering multidisciplinary programs with focus on innovation and research.",
        courses: [
            { name: "B.Tech", fee: "₹2,00,000/year" },
            { name: "BBA", fee: "₹1,20,000/year" },
            { name: "B.Com", fee: "₹80,000/year" },
            { name: "MBA", fee: "₹3,00,000/year" }
        ],
        image: "Usha Martin University"
    },
    {
        name: "Amity University Ranchi",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Branch of prestigious Amity University offering quality education in engineering, management, and applied sciences.",
        courses: [
            { name: "B.Tech", fee: "₹2,80,000/year" },
            { name: "BBA", fee: "₹1,80,000/year" },
            { name: "B.Com", fee: "₹1,20,000/year" },
            { name: "MBA", fee: "₹4,50,000/year" }
        ],
        image: "Amity University Ranchi"
    },
    {
        name: "Central University of Jharkhand",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Central university established in 2009, offering undergraduate, postgraduate, and doctoral programs across various disciplines.",
        courses: [
            { name: "B.A", fee: "₹5,000/year" },
            { name: "B.Sc", fee: "₹8,000/year" },
            { name: "M.A", fee: "₹10,000/year" },
            { name: "M.Sc", fee: "₹12,000/year" },
            { name: "PhD", fee: "₹15,000/year" }
        ],
        image: "CUJ Campus"
    },
    {
        name: "Ranchi Institute of Neuro-Psychiatry and Allied Sciences",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Specialized medical institute established in 1918, one of the oldest mental health institutions in India.",
        courses: [
            { name: "MD Psychiatry", fee: "₹1,80,000/year" },
            { name: "DM Neurology", fee: "₹2,00,000/year" },
            { name: "M.Sc Clinical Psychology", fee: "₹60,000/year" }
        ],
        image: "RINPAS Hospital"
    },
    {
        name: "Jharkhand Rai University",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Private university offering diverse programs in engineering, management, law, and other professional courses.",
        courses: [
            { name: "B.Tech", fee: "₹1,50,000/year" },
            { name: "BBA", fee: "₹90,000/year" },
            { name: "LLB", fee: "₹70,000/year" },
            { name: "MBA", fee: "₹2,20,000/year" }
        ],
        image: "JRU Campus"
    },
    {
        name: "Ranchi College",
        city: "Ranchi",
        state: "Jharkhand",
        description: "One of the oldest colleges in Ranchi, affiliated to Ranchi University, offering undergraduate and postgraduate programs.",
        courses: [
            { name: "B.A", fee: "₹8,000/year" },
            { name: "B.Com", fee: "₹10,000/year" },
            { name: "B.Sc", fee: "₹12,000/year" },
            { name: "M.A", fee: "₹15,000/year" }
        ],
        image: "Ranchi College Building"
    },
    {
        name: "Kamla Nehru College for Women",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Women's college affiliated to Ranchi University, dedicated to women's education and empowerment.",
        courses: [
            { name: "B.A", fee: "₹10,000/year" },
            { name: "B.Com", fee: "₹12,000/year" },
            { name: "B.Sc", fee: "₹15,000/year" },
            { name: "BCA", fee: "₹50,000/year" }
        ],
        image: "KN College for Women"
    },
    {
        name: "YBN University",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Private university offering diverse programs in engineering, management, pharmacy, and other professional courses.",
        courses: [
            { name: "B.Tech", fee: "₹1,60,000/year" },
            { name: "B.Pharm", fee: "₹1,20,000/year" },
            { name: "BBA", fee: "₹80,000/year" },
            { name: "MBA", fee: "₹2,00,000/year" }
        ],
        image: "YBN University Campus"
    },
    {
        name: "Netaji Subhas University of Technology",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Technical university offering engineering and technology programs with modern infrastructure and facilities.",
        courses: [
            { name: "B.Tech Computer Science", fee: "₹90,000/year" },
            { name: "B.Tech Mechanical", fee: "₹85,000/year" },
            { name: "B.Tech Civil", fee: "₹80,000/year" },
            { name: "M.Tech", fee: "₹70,000/year" }
        ],
        image: "NSUT Ranchi Campus"
    },
    {
        name: "Indian School of Mines University",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Specialized mining and geological engineering institute, now IIT (ISM) Dhanbad campus in Ranchi region.",
        courses: [
            { name: "B.Tech Mining", fee: "₹2,50,000/year" },
            { name: "B.Tech Petroleum", fee: "₹2,50,000/year" },
            { name: "M.Tech", fee: "₹1,00,000/year" },
            { name: "PhD", fee: "₹50,000/year" }
        ],
        image: "ISM Campus"
    },
    {
        name: "Sarala Birla University",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Private university offering multidisciplinary programs with focus on innovation, research, and industry collaboration.",
        courses: [
            { name: "B.Tech", fee: "₹2,20,000/year" },
            { name: "BBA", fee: "₹1,20,000/year" },
            { name: "B.Com", fee: "₹90,000/year" },
            { name: "MBA", fee: "₹3,50,000/year" }
        ],
        image: "Sarala Birla University"
    },
       {
        name: "RKDF University",
        city: "Ranchi",
        state: "Jharkhand",
        description: "Private university established to provide quality education in engineering, management, pharmacy, and other professional courses with modern infrastructure and experienced faculty.",
        courses: [
            { name: "B.Tech Computer Science", fee: "₹1,75,000/year" },
            { name: "B.Tech Mechanical", fee: "₹1,65,000/year" },
            { name: "B.Tech Civil", fee: "₹1,60,000/year" },
            { name: "B.Pharm", fee: "₹1,40,000/year" },
            { name: "BBA", fee: "₹95,000/year" },
            { name: "B.Com", fee: "₹75,000/year" },
            { name: "MBA", fee: "₹2,80,000/year" },
            { name: "M.Tech", fee: "₹1,50,000/year" }
        ],
        image: "RKDF University Campus"
    },

];

// Generate more colleges for each state
function generateColleges() {
    const states = [
        { name: "Andhra Pradesh", capital: "Amaravati", cities: ["Vijayawada", "Visakhapatnam", "Guntur", "Nellore", "Kurnool"] },
        { name: "Arunachal Pradesh", capital: "Itanagar", cities: ["Tezpur", "Naharlagun", "Pasighat", "Bomdila"] },
        { name: "Assam", capital: "Dispur", cities: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Tezpur"] },
        { name: "Bihar", capital: "Patna", cities: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Darbhanga"] },
        { name: "Chhattisgarh", capital: "Raipur", cities: ["Raipur", "Bhilai", "Korba", "Bilaspur", "Durg"] },
        { name: "Goa", capital: "Panaji", cities: ["Panaji", "Margao", "Vasco da Gama", "Mapusa"] },
        { name: "Gujarat", capital: "Gandhinagar", cities: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar"] },
        { name: "Haryana", capital: "Chandigarh", cities: ["Gurgaon", "Faridabad", "Panipat", "Ambala", "Karnal"] },
        { name: "Himachal Pradesh", capital: "Shimla", cities: ["Shimla", "Dharamshala", "Solan", "Mandi", "Kullu"] },
        { name: "Jharkhand", capital: "Ranchi", cities: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar"] },
        { name: "Karnataka", capital: "Bangalore", cities: ["Bangalore", "Mysore", "Hubli", "Mangalore", "Belgaum"] },
        { name: "Kerala", capital: "Thiruvananthapuram", cities: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kollam"] },
        { name: "Madhya Pradesh", capital: "Bhopal", cities: ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"] },
        { name: "Maharashtra", capital: "Mumbai", cities: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"] },
        { name: "Manipur", capital: "Imphal", cities: ["Imphal", "Thoubal", "Bishnupur", "Churachandpur"] },
        { name: "Meghalaya", capital: "Shillong", cities: ["Shillong", "Tura", "Jowai", "Nongpoh"] },
        { name: "Mizoram", capital: "Aizawl", cities: ["Aizawl", "Lunglei", "Saiha", "Champhai"] },
        { name: "Nagaland", capital: "Kohima", cities: ["Kohima", "Dimapur", "Mokokchung", "Tuensang"] },
        { name: "Odisha", capital: "Bhubaneshwar", cities: ["Bhubaneshwar", "Cuttack", "Rourkela", "Puri", "Berhampur"] },
        { name: "Punjab", capital: "Chandigarh", cities: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Bathinda"] },
        { name: "Rajasthan", capital: "Jaipur", cities: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer"] },
        { name: "Sikkim", capital: "Gangtok", cities: ["Gangtok", "Namchi", "Gyalshing", "Mangan"] },
        { name: "Tamil Nadu", capital: "Chennai", cities: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"] },
        { name: "Telangana", capital: "Hyderabad", cities: ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar"] },
        { name: "Tripura", capital: "Agartala", cities: ["Agartala", "Dharmanagar", "Udaipur", "Kailashahar"] },
        { name: "Uttarakhand", capital: "Dehradun", cities: ["Dehradun", "Haridwar", "Nainital", "Roorkee", "Haldwani"] },
        { name: "Uttar Pradesh", capital: "Lucknow", cities: ["Lucknow", "Kanpur", "Agra", "Varanasi", "Allahabad"] },
        { name: "West Bengal", capital: "Kolkata", cities: ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri"] },
        { name: "Andaman and Nicobar Islands", capital: "Port Blair", cities: ["Port Blair", "Diglipur", "Mayabunder", "Rangat"] },
        { name: "Chandigarh", capital: "Chandigarh", cities: ["Chandigarh", "Mohali", "Panchkula"] },
        { name: "Dadra and Nagar Haveli and Daman & Diu", capital: "Daman", cities: ["Daman", "Diu", "Silvassa"] },
        { name: "The Government of NCT of Delhi", capital: "Delhi", cities: ["Delhi", "New Delhi", "Gurgaon", "Faridabad", "Noida"] },
        { name: "Jammu & Kashmir", capital: "Srinagar", cities: ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Udhampur"] },
        { name: "Ladakh", capital: "Leh", cities: ["Leh", "Kargil", "Nubra", "Zanskar"] },
        { name: "Lakshadweep", capital: "Kavaratti", cities: ["Kavaratti", "Agatti", "Minicoy"] },
        { name: "Puducherry", capital: "Puducherry", cities: ["Puducherry", "Karaikal", "Mahe", "Yanam"] }
    ];

    const collegeTypes = [
        "University", "Institute of Technology", "Medical College", "Engineering College",
        "Arts College", "Commerce College", "Science College", "Management Institute",
        "Law College", "Pharmacy College", "Agricultural College", "Polytechnic"
    ];

    const courses = [
        { name: "B.Tech Computer Science", fee: "₹1,50,000/year" },
        { name: "B.Tech Mechanical", fee: "₹1,20,000/year" },
        { name: "B.Tech Civil", fee: "₹1,00,000/year" },
        { name: "B.Tech Electronics", fee: "₹1,30,000/year" },
        { name: "MBBS", fee: "₹5,00,000/year" },
        { name: "BDS", fee: "₹3,00,000/year" },
        { name: "B.Com", fee: "₹25,000/year" },
        { name: "B.A", fee: "₹15,000/year" },
        { name: "B.Sc", fee: "₹30,000/year" },
        { name: "MBA", fee: "₹2,00,000/year" },
        { name: "MCA", fee: "₹80,000/year" },
        { name: "LLB", fee: "₹60,000/year" },
        { name: "B.Pharm", fee: "₹1,00,000/year" },
        { name: "BBA", fee: "₹75,000/year" }
    ];

    let allColleges = [...sampleColleges];

    states.forEach(state => {
        const collegesPerState = Math.floor(Math.random() * 8) + 12; // 12-20 colleges per state

        for (let i = 0; i < collegesPerState; i++) {
            const city = state.cities[Math.floor(Math.random() * state.cities.length)];
            const collegeType = collegeTypes[Math.floor(Math.random() * collegeTypes.length)];
            const randomCourses = [];

            // Add 3-6 random courses
            const numCourses = Math.floor(Math.random() * 4) + 3;
            for (let j = 0; j < numCourses; j++) {
                const course = courses[Math.floor(Math.random() * courses.length)];
                if (!randomCourses.find(c => c.name === course.name)) {
                    randomCourses.push(course);
                }
            }

            const collegeName = `${city} ${collegeType}`;

            // Avoid duplicates
            if (!allColleges.find(c => c.name === collegeName)) {
                allColleges.push({
                    name: collegeName,
                    city: city,
                    state: state.name,
                    description: `Established institution offering quality education in ${city}. Known for academic excellence, modern facilities, and strong industry connections. The college provides comprehensive programs with experienced faculty and state-of-the-art infrastructure.`,
                    courses: randomCourses,
                    image: `${collegeName} Campus`
                });
            }
        }
    });

    return allColleges;
}

// Initialize data
function initializeData() {
    collegesData = generateColleges();
    filteredColleges = [...collegesData];

    populateStateFilter();
    renderColleges();

    setTimeout(() => {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('colleges-container').style.display = 'grid';
    }, 1000);
}

// Populate state filter
function populateStateFilter() {
    const stateFilter = document.getElementById('state-filter');
    const states = [...new Set(collegesData.map(college => college.state))].sort();

    states.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateFilter.appendChild(option);
    });
}

// Update city filter based on selected state
function updateCityFilter(selectedState) {
    const cityFilter = document.getElementById('city-filter');
    cityFilter.innerHTML = '<option value="">Select City</option>';

    if (selectedState) {
        const cities = [...new Set(collegesData
            .filter(college => college.state === selectedState)
            .map(college => college.city))].sort();

        cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            cityFilter.appendChild(option);
        });
    }
}

// Filter colleges
function filterColleges() {
    const searchTerm = document.getElementById('search-box').value.toLowerCase();
    const selectedState = document.getElementById('state-filter').value;
    const selectedCity = document.getElementById('city-filter').value;

    if (selectedState && !selectedCity) {
        updateCityFilter(selectedState);
    }

    filteredColleges = collegesData.filter(college => {
        const matchesSearch = !searchTerm ||
            college.name.toLowerCase().includes(searchTerm) ||
            college.city.toLowerCase().includes(searchTerm) ||
            college.state.toLowerCase().includes(searchTerm) ||
            college.courses.some(course => course.name.toLowerCase().includes(searchTerm));

        const matchesState = !selectedState || college.state === selectedState;
        const matchesCity = !selectedCity || college.city === selectedCity;

        return matchesSearch && matchesState && matchesCity;
    });

    renderColleges();
}

// Handle search with suggestions
function handleSearch() {
    const searchTerm = document.getElementById('search-box').value.toLowerCase();
    const suggestionsDiv = document.getElementById('suggestions');

    if (searchTerm.length > 0) {
        const suggestions = collegesData
            .filter(college =>
                college.name.toLowerCase().includes(searchTerm) ||
                college.city.toLowerCase().includes(searchTerm) ||
                college.state.toLowerCase().includes(searchTerm)
            )
            .slice(0, 5)
            .map(college => ({
                text: college.name,
                subtext: `${college.city}, ${college.state}`
            }));

        if (suggestions.length > 0) {
            suggestionsDiv.innerHTML = suggestions
                .map(suggestion =>
                    `<div class="suggestion-item" onclick="selectSuggestion('${suggestion.text}')">
                                <strong>${suggestion.text}</strong><br>
                                <small>${suggestion.subtext}</small>
                            </div>`
                ).join('');
            suggestionsDiv.style.display = 'block';
        } else {
            suggestionsDiv.style.display = 'none';
        }
    } else {
        suggestionsDiv.style.display = 'none';
    }

    filterColleges();
}

// Select suggestion
function selectSuggestion(collegeName) {
    document.getElementById('search-box').value = collegeName;
    document.getElementById('suggestions').style.display = 'none';
    filterColleges();
}

// Hide suggestions when clicking outside
document.addEventListener('click', function (event) {
    if (!event.target.closest('.search-container')) {
        document.getElementById('suggestions').style.display = 'none';
    }
});

// Render colleges
function renderColleges() {
    const container = document.getElementById('colleges-container');
    const noResults = document.getElementById('no-results');

    if (filteredColleges.length === 0) {
        container.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    container.style.display = 'grid';

    container.innerHTML = filteredColleges.map(college => `
                <div class="college-card" onclick="showCollegeDetail('${college.name}')">
                    <div class="college-image">${college.image}</div>
                    <div class="college-info">
                        <div class="college-name">${college.name}</div>
                        <div class="college-location">📍 ${college.city}, ${college.state}</div>
                        <div class="college-description">${college.description.substring(0, 120)}...</div>
                    </div>
                </div>
            `).join('');
}

// Show college detail
function showCollegeDetail(collegeName) {
    const college = collegesData.find(c => c.name === collegeName);
    if (!college) return;

    const detailContent = document.getElementById('college-detail-content');
    detailContent.innerHTML = `
                <h1 style="color: #051747; margin-bottom: 1rem;">${college.name}</h1>
                <div style="color: #535F80; font-size: 1.2rem; margin-bottom: 2rem;">
                    📍 ${college.city}, ${college.state}
                </div>
                
                <div style="background: #E7E9F0; padding: 1.5rem; border-radius: 10px; margin-bottom: 2rem;">
                    <div style="width: 100%; height: 300px; background: linear-gradient(135deg, #535F80, #081F62); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: #FEFEFE; font-size: 1.5rem; font-weight: bold; margin-bottom: 1rem;">
                        ${college.image}
                    </div>
                </div>

                <div style="margin-bottom: 2rem;">
                    <h2 style="color: #051747; margin-bottom: 1rem;">About the College</h2>
                    <p style="color: #081F62; line-height: 1.6;">${college.description}</p>
                </div>

                <div style="margin-bottom: 2rem;">
                    <h2 style="color: #051747; margin-bottom: 1rem;">Courses Offered</h2>
                    <div class="course-list">
                        ${college.courses.map((course, index) => `
                            <div class="course-item ${index === 0 ? 'selected' : ''}" onclick="selectCourse('${course.fee}', this)">
                                <strong>${course.name}</strong>
                            </div>
                        `).join('')}
                    </div>
                    <div class="fee-display" id="fee-display">
                        Course Fee: ${college.courses[0]?.fee || 'Not Available'}
                    </div>
                </div>

                <div style="background: #E7E9F0; padding: 1.5rem; border-radius: 10px;">
                    <h3 style="color: #051747; margin-bottom: 1rem;">Contact Information</h3>
                    <p style="color: #535F80;">📧 admissions@${college.name.toLowerCase().replace(/\s+/g, '')}.edu.in</p>
                    <p style="color: #535F80;">📞 +91-XXX-XXX-XXXX</p>
                    <p style="color: #535F80;">🌐 www.${college.name.toLowerCase().replace(/\s+/g, '')}.edu.in</p>
                </div>
            `;

    showPage('college-detail');
}

// Select course and update fee
function selectCourse(fee, element) {
    // Remove selected class from all course items
    document.querySelectorAll('.course-item').forEach(item => {
        item.classList.remove('selected');
    });

    // Add selected class to clicked item
    element.classList.add('selected');

    // Update fee display
    document.getElementById('fee-display').textContent = `Course Fee: ${fee}`;
}

// Show different pages
function showPage(pageId) {
    // Hide all pages
    document.getElementById('home-page').style.display = 'none';
    document.getElementById('contact-page').style.display = 'none';
    document.getElementById('college-detail').style.display = 'none';

    // Show selected page
    document.getElementById(pageId).style.display = 'block';

    // Update navigation
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });

    if (pageId === 'home-page') {
        document.getElementById('home-link').classList.add('active');
    } else if (pageId === 'contact-page') {
        document.getElementById('contact-link').classList.add('active');
    }

    currentPage = pageId;
}

// Show home page
function showHomePage() {
    showPage('home-page');
}

// Show contact page
function showContactPage() {
    showPage('contact-page');
}

// Handle contact form submission
function handleContactSubmit(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simulate form submission
    alert(`Thank you, ${name}! Your message has been sent successfully. We'll get back to you at ${email} soon.`);

    // Reset form
    event.target.reset();
}

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    initializeData();
});
