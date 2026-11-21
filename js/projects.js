// PROJECT DATA. To add a project, copy one {...} block. t=title, c=category, tech=technologies, d=description, f=feature list, i=icon, g=gradient colors
const PROJECTS=[
{t:"Electricity Bill Calculating System",c:"Academic Project",tech:["Python","Pandas"],d:"A Python-based application that calculates electricity consumption and monthly bills, displaying consumed units, applicable charges, and the total bill.",f:["Calculates consumed units","Shows applicable charges","Displays the total bill"],i:"fa-bolt",g:"#8B5CF6,#38BDF8"},
{t:"Student Result Management System",c:"Academic Project",tech:["Python","OOP"],d:"A system for managing student information, marks, grades, and academic performance. It calculates total marks, percentages, and grades.",f:["Stores student information and marks","Calculates totals and percentages","Assigns grades"],i:"fa-user-graduate",g:"#38BDF8,#6366F1"},
{t:"Personal Portfolio Website",c:"Academic Project",tech:["HTML","CSS","JavaScript"],d:"A responsive personal website showcasing professional information, technical skills, achievements, and projects.",f:["Responsive layout","Skills and projects sections","Professional information"],i:"fa-globe",g:"#6366F1,#8B5CF6"},
{t:"Personal Finance Dashboard",c:"Sample / Concept",tech:["HTML","CSS","JavaScript"],d:"A design concept. Not a completed project.",f:["Expense tracking interface","Financial visualization","Monthly spending dashboard","Responsive dashboard design"],i:"fa-chart-pie",g:"#0EA5E9,#8B5CF6"},
{t:"AI Chatbot Interface",c:"Sample / Concept",tech:["HTML","CSS","JavaScript"],d:"A frontend concept. It does not include real AI integration.",f:["Modern chat interface","Chat bubbles","Typing animation","Interactive frontend demo"],i:"fa-comments",g:"#8B5CF6,#EC4899"},
{t:"Weather Forecast Application",c:"Sample / Concept",tech:["HTML","CSS","JavaScript"],d:"A design concept that would use sample data unless a weather API is connected.",f:["Weather dashboard","Search interface","Weather information display","Sample data clearly labelled"],i:"fa-cloud-sun",g:"#38BDF8,#3B82F6"},
{t:"E-Commerce Website",c:"Sample / Concept",tech:["HTML","CSS","JavaScript"],d:"A design concept for an online store frontend.",f:["Product cards","Shopping cart interface","Product filtering","Responsive layout"],i:"fa-cart-shopping",g:"#A855F7,#38BDF8"},
{t:"Student Attendance Management System",c:"Sample / Concept",tech:["Python","JavaScript"],d:"A design concept for tracking attendance.",f:["Student records","Attendance dashboard","Attendance statistics","Interactive interface"],i:"fa-clipboard-user",g:"#6366F1,#38BDF8"}];
// SKILLS DATA: each group has a heading (h), an icon (i) and skills [name, level]. Edit levels honestly as you grow
const SKILLS=[
{h:"Frontend Development",i:"fa-code",s:[["HTML5","Learning"],["CSS3","Learning"],["JavaScript","Developing"],["Responsive Web Design","Learning"],["Bootstrap","Beginner"]]},
{h:"Programming",i:"fa-terminal",s:[["Python","Developing"],["Object-Oriented Programming","Developing"],["Problem Solving","Developing"]]},
{h:"Python Libraries",i:"fa-table",s:[["NumPy","Beginner"],["Pandas","Learning"]]},
{h:"Development Tools",i:"fa-screwdriver-wrench",s:[["GitHub","Beginner"],["Visual Studio Code","Learning"]]},
{h:"Areas of Interest",i:"fa-lightbulb",s:[["Artificial Intelligence",""],["Machine Learning",""],["Web Development",""],["Freelancing",""]]}];
// CAREER GOALS: just a list of sentences shown as cards
const GOALS=["Become a skilled professional web developer","Start working as a freelancer","Develop expertise in modern frontend technologies","Explore Artificial Intelligence and Machine Learning","Build real-world projects","Continuously improve technical and communication skills"];
