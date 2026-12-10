/* Calculator Hub: dependency-free client app. No dynamic code execution or HTML injection. */
(() => {
'use strict';
const groups = [
['Basic Mathematics','Basic Calculator|Scientific Calculator|Percentage Calculator|Fraction Calculator|Decimal Calculator|Ratio Calculator|Proportion Calculator|Average Calculator|Rounding Calculator|Random Number Calculator'],
['Finance & Money','Compound Interest Calculator|Simple Interest Calculator|Loan Calculator|EMI Calculator|Mortgage Calculator|Investment Return Calculator|Savings Calculator|Inflation Calculator|Profit & Loss Calculator|Discount Calculator'],
['Business','Business Profit Calculator|Gross Profit Calculator|Net Profit Calculator|Markup Calculator|Margin Calculator|Break-Even Calculator|Sales Tax Calculator|VAT Calculator|Commission Calculator|Revenue Calculator'],
['Salary & Employment','Salary Calculator|Hourly to Salary Calculator|Salary to Hourly Calculator|Overtime Calculator|Paycheck Calculator|Annual Salary Calculator|Freelance Rate Calculator|Employee Cost Calculator|Work Hours Calculator|Leave Pay Calculator'],
['Health & Fitness','BMI Calculator|BMR Calculator|TDEE Calculator|Body Fat Calculator|Ideal Weight Calculator|Calorie Calculator|Protein Calculator|Water Intake Calculator|Waist-to-Height Calculator|Macro Calculator'],
['Date & Time','Age Calculator|Date Difference Calculator|Days Between Dates Calculator|Time Calculator|Hours Calculator|Countdown Calculator|Birthday Calculator|Working Days Calculator|Weeks Calculator|Time Zone Calculator'],
['Unit Conversion','Length Converter|Weight Converter|Temperature Converter|Area Converter|Volume Converter|Speed Converter|Pressure Converter|Energy Converter|Power Converter|Data Storage Converter'],
['Construction & Home','Paint Calculator|Flooring Calculator|Concrete Calculator|Brick Calculator|Tile Calculator|Roofing Calculator|Wall Area Calculator|Room Area Calculator|Wallpaper Calculator|Fence Calculator'],
['Education','GPA Calculator|CGPA Calculator|Grade Calculator|Exam Score Calculator|Weighted Grade Calculator|Percentage Marks Calculator|Final Grade Calculator|Scholarship Calculator|Study Hours Calculator|Attendance Calculator'],
['Statistics','Mean Calculator|Median Calculator|Mode Calculator|Standard Deviation Calculator|Variance Calculator|Probability Calculator|Permutation Calculator|Combination Calculator|Z-Score Calculator|Statistical Range Calculator'],
['Geometry','Circle Calculator|Triangle Calculator|Rectangle Calculator|Square Calculator|Trapezoid Calculator|Polygon Calculator|Sphere Calculator|Cylinder Calculator|Cone Calculator|Cuboid Calculator'],
['Physics','Force Calculator|Velocity Calculator|Acceleration Calculator|Distance Calculator|Work Calculator|Power Calculator|Momentum Calculator|Kinetic Energy Calculator|Potential Energy Calculator|Density Calculator'],
['Electrical & Electronics',"Ohm's Law Calculator|Voltage Calculator|Current Calculator|Resistance Calculator|Electrical Power Calculator|Electricity Cost Calculator|Battery Life Calculator|Resistor Calculator|Series Circuit Calculator|Parallel Circuit Calculator"],
['Computer & Digital','Binary Calculator|Hex Calculator|Octal Calculator|ASCII Calculator|IP Subnet Calculator|CIDR Calculator|Bandwidth Calculator|Download Time Calculator|File Size Calculator|Pixel Density Calculator'],
['SEO & Digital Marketing','CTR Calculator|CPC Calculator|CPM Calculator|CPA Calculator|ROAS Calculator|Conversion Rate Calculator|Engagement Rate Calculator|Ad Revenue Calculator|Keyword Density Calculator|SEO Score Calculator'],
['Travel & Vehicles','Fuel Cost Calculator|Mileage Calculator|Trip Cost Calculator|Distance Calculator|Speed Calculator|Vehicle Loan Calculator|Car Depreciation Calculator|Fuel Efficiency Converter|Travel Time Calculator|Tolls & Trip Budget Calculator'],
['Food & Cooking','Recipe Scaling Calculator|Cooking Conversion Calculator|Food Cost Calculator|Calories in Meal Calculator|Baking Converter|Ingredient Ratio Calculator|Portion Calculator|Catering Cost Calculator|Kitchen Unit Converter|Food Waste Calculator'],
['Agriculture & Gardening','Fertilizer Calculator|Seed Calculator|Plant Spacing Calculator|Garden Area Calculator|Irrigation Calculator|Crop Yield Calculator|Soil Volume Calculator|Mulch Calculator|Pesticide Dilution Calculator|Harvest Profit Calculator'],
['Advanced Mathematics','Algebra Calculator|Equation Solver|Quadratic Equation Calculator|Logarithm Calculator|Exponent Calculator|Matrix Calculator|Derivative Calculator|Integral Calculator|Trigonometry Calculator|Scientific Notation Calculator'],
['Everyday & Lifestyle','Rent Split Calculator|Household Budget Calculator|Grocery Budget Calculator|Tip Calculator|Wedding Budget Calculator|Pet Age Calculator|Lottery Probability Calculator|Subscription Cost Calculator|Net Worth Calculator|Savings Goal Calculator']
];

groups.push(
['Chemistry & Laboratory','Molarity Calculator|Dilution Final Volume Calculator|pH Calculator|pOH Calculator|PPM Concentration Calculator|Mass Concentration Calculator|Ideal Gas Pressure Calculator|Ideal Gas Volume Calculator|Percent Yield Calculator|Beer-Lambert Absorbance Calculator'],
['Astronomy & Space','Light Travel Time Calculator|Redshift Calculator|Hubble Distance Calculator|Orbital Velocity Calculator|Escape Velocity Calculator|Orbital Period Calculator|Angular Size Calculator|Telescope Magnification Calculator|Parallax Distance Calculator|Stellar Luminosity Calculator'],
['Mechanical Engineering','Torque Calculator|Angular Velocity Calculator|Rotational Kinetic Energy Calculator|Mechanical Stress Calculator|Strain Calculator|Young Modulus Calculator|Pressure Calculator|Hydraulic Force Calculator|Mechanical Advantage Calculator|Mechanical Efficiency Calculator'],
['Renewable Energy','Solar Panel Power Calculator|Daily Solar Energy Calculator|Battery Capacity Calculator|Battery Runtime Calculator|Wind Turbine Power Calculator|Wind Rotor Area Calculator|Solar System Size Calculator|CO2 Avoided Calculator|EV Charging Time Calculator|EV Charging Cost Calculator'],
['Real Estate','Gross Rental Yield Calculator|Capitalization Rate Calculator|Cash-on-Cash Return Calculator|Property Price per Sq Ft Calculator|Rent per Sq Ft Calculator|Property Appreciation CAGR Calculator|Down Payment Amount Calculator|Loan-to-Value Calculator|Debt Service Coverage Ratio Calculator|Gross Rent Multiplier Calculator'],
['Logistics & Shipping','Volumetric Weight Calculator|Dimensional Weight Calculator|Cube Utilization Calculator|Shipping Cost Calculator|Pallet Count Calculator|Shipment Volume Calculator|Fuel Surcharge Calculator|Delivery Time Calculator|Inventory Turnover Calculator|Reorder Point Calculator'],
['Advanced Statistics','Binomial Probability Calculator|Expected Value Calculator|Coefficient of Variation Calculator|Standard Error Calculator|Margin of Error Calculator|Sample Size Calculator|Bayes Theorem Calculator|Percentile Rank Calculator|Normal Z-Score Calculator|Poisson Probability Calculator'],
['Sports & Fitness','Running Pace Calculator|Running Speed Calculator|Cooper Test VO2 Max Calculator|Target Heart Rate Calculator|One Rep Max Calculator|MET Calorie Burn Calculator|Swimming Pace Calculator|Jump Height Calculator|Body Surface Area Calculator|Cycling Speed Calculator'],
['Manufacturing & Quality','Overall Equipment Effectiveness Calculator|Defect Rate Calculator|First Pass Yield Calculator|Scrap Rate Calculator|Production Rate Calculator|Cycle Time Calculator|Takt Time Calculator|Capacity Utilization Calculator|Material Yield Calculator|Cost per Unit Calculator'],
['Finance & Investing','CAGR Calculator|Dividend Yield Calculator|Earnings per Share Calculator|Price-to-Earnings Ratio Calculator|Return on Investment Calculator|Investment Payback Period Calculator|Future Value Calculator|Present Value Calculator|Real Return Calculator|Rule of 72 Calculator']
);

groups.push(['Environment & Climate','Carbon Emissions Calculator|Carbon Intensity Calculator|Water Footprint Calculator|Rainwater Harvesting Volume Calculator|Stormwater Runoff Calculator|Energy Intensity Calculator|Waste Diversion Rate Calculator|Recycling Rate Calculator|Waste per Capita Calculator|Carbon Offset Cost Calculator'],
['Acoustics & Sound','Sound Wavelength Calculator|Sound Frequency Calculator|Sound Intensity Calculator|Sound Level Calculator|Echo Distance Calculator|Doppler Effect Calculator|Beat Frequency Calculator|Sound Pressure Level Calculator|Inverse Square Sound Calculator|Sound Transmission Loss Calculator'],
['Optics & Photography','Lens F-Number Calculator|Exposure Value Calculator|Crop Factor Calculator|Pixel Density Calculator|Megapixel Calculator|Image Aspect Ratio Calculator|Print Size Calculator|Shutter Speed Reciprocal Calculator|Flash Guide Number Calculator|Hyperfocal Distance Calculator'],
['Water & Hydrology','Water Flow Rate Calculator|Water Volume Calculator|Pipe Flow Velocity Calculator|Hydrostatic Pressure Calculator|Tank Fill Time Calculator|Water Bill Calculator|Pump Hydraulic Power Calculator|Rainfall Intensity Calculator|Water Hardness Calculator|Chlorine Dosage Calculator'],
['Education & Study','Weighted Grade Calculator|GPA Calculator|Exam Percentage Calculator|Required Final Exam Score Calculator|Attendance Rate Calculator|Weekly Study Hours Calculator|Reading Speed Calculator|Class Average Calculator|Grade Gap Calculator|Monthly Study Hours Calculator'],
['Project & Operations','Work Productivity Calculator|Task Duration Calculator|Resource Utilization Calculator|Schedule Variance Calculator|Cost Variance Calculator|Schedule Performance Index Calculator|Cost Performance Index Calculator|Break-Even Units Calculator|Worker Capacity Calculator|Service Level Calculator'],
['Ecommerce & Retail','Store Conversion Rate Calculator|Average Order Value Calculator|Revenue per Visitor Calculator|Gross Margin Calculator|Discounted Price Calculator|Markup Price Calculator|Tax-Inclusive Price Calculator|Shipping Profit Calculator|Inventory Sell-Through Calculator|Order Return Rate Calculator'],
['Personal Budgeting','Savings Rate Calculator|Expense Ratio Calculator|Debt-to-Income Ratio Calculator|Emergency Fund Months Calculator|Daily Spending Budget Calculator|Net Worth Calculator|Monthly Cash Flow Calculator|Sinking Fund Calculator|Budget Variance Calculator|Bill Split Calculator'],
['Food & Nutrition','Recipe Scaling Calculator|Calories per Serving Calculator|Ingredient Cost Calculator|Baker Hydration Calculator|Macro Calories Calculator|Food Waste Rate Calculator|Price per 100g Calculator|Fahrenheit to Celsius Calculator|Baker Percentage Calculator|Cooking Yield Calculator'],
['Electronics & Circuits','Ohms Law Voltage Calculator|Ohms Law Current Calculator|Ohms Law Resistance Calculator|Electrical Power Calculator|Series Resistance Calculator|Parallel Resistance Calculator|Electrical Charge Calculator|Capacitor Energy Calculator|RC Time Constant Calculator|Battery Energy Calculator']);
groups.push(['Civil Engineering','Concrete Volume Calculator|Concrete Slab Volume Calculator|Concrete Bag Count Calculator|Rebar Weight Calculator|Slope Percentage Calculator|Slope Angle Calculator|Excavation Volume Calculator|Asphalt Quantity Calculator|Cantilever Beam Deflection Calculator|Retaining Wall Pressure Calculator'],
['Human Resources','Employee Turnover Rate Calculator|Employee Retention Rate Calculator|Absenteeism Rate Calculator|Full-Time Equivalent Calculator|Overtime Pay Calculator|Cost per Hire Calculator|Offer Acceptance Rate Calculator|Revenue per Employee Calculator|Payroll to Revenue Ratio Calculator|Headcount Growth Calculator'],
['Transportation','Fuel Economy Calculator|Fuel Consumption per 100km Calculator|Trip Fuel Cost Calculator|Travel Time Calculator|Average Travel Speed Calculator|Travel Distance Calculator|Passenger Load Factor Calculator|Vehicle Utilization Calculator|Braking Distance Calculator|Vehicle Trip Emissions Calculator'],
['Insurance & Risk','Expected Claim Cost Calculator|Insurance Loss Ratio Calculator|Insurance Expense Ratio Calculator|Combined Ratio Calculator|Claim After Deductible Calculator|Coinsurance Payment Calculator|Insurer Claim Payout Calculator|Claim Frequency Calculator|Claim Severity Calculator|Premium per Coverage Calculator'],
['Gardening & Landscaping','Topsoil Volume Calculator|Mulch Volume Calculator|Seed Quantity Calculator|Lawn Area Calculator|Plant Spacing Count Calculator|Fertilizer Quantity Calculator|Soil and Compost Blend Calculator|Irrigation Duration Calculator|Garden Fence Length Calculator|Paver Count Calculator'],
['Data & Infrastructure','Data Transfer Time Calculator|Data Compression Ratio Calculator|Storage Growth Calculator|Monthly Storage Cost Calculator|Service Uptime Calculator|Downtime Calculator|Cache Hit Rate Calculator|System Error Rate Calculator|Request Throughput Calculator|Bandwidth Capacity Calculator'],
['Digital Marketing & SEO','Click-Through Rate Calculator|Cost per Click Calculator|Cost per Thousand Impressions Calculator|Cost per Acquisition Calculator|Return on Ad Spend Calculator|Website Bounce Rate Calculator|Session Conversion Rate Calculator|Email Open Rate Calculator|Email Click Rate Calculator|Revenue per Thousand Impressions Calculator'],
['Event Planning','Event Cost per Guest Calculator|Catering Portion Calculator|Event Table Count Calculator|Venue Capacity Utilization Calculator|Ticket Gross Revenue Calculator|Ticket Net Revenue Calculator|Event Profit Calculator|Event Profit Margin Calculator|Guest to Volunteer Ratio Calculator|Event Registration Rate Calculator'],
['Materials & Manufacturing','Material Density Calculator|Material Volume Calculator|Material Mass Calculator|Sheet Material Weight Calculator|Cylinder Volume Calculator|Pipe Wall Volume Calculator|Thermal Expansion Calculator|Material Waste Calculator|Material Yield Calculator|Material Cost Calculator'],
['Business Planning','Gross Profit Margin Calculator|Contribution Margin Ratio Calculator|Operating Profit Margin Calculator|Break-Even Revenue Calculator|Markup on Cost Calculator|Discount Amount Calculator|Sales Growth Rate Calculator|Customer Acquisition Cost Calculator|Customer Lifetime Value Calculator|Customer Churn Rate Calculator']);
groups.push(['Healthcare Operations','Patient Wait Time Calculator|Bed Occupancy Rate Calculator|Appointment No-Show Rate Calculator|Appointment Utilization Calculator|Average Length of Stay Calculator|Staff-to-Patient Ratio Calculator|Medication Inventory Days Calculator|Clinic Revenue per Visit Calculator|Readmission Rate Calculator|Medical Equipment Utilization Calculator']);
const slugify = s => s.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const categories = groups.map((g,i)=>({id:`cat-${i+1}`,name:g[0],slug:slugify(g[0]),description:`Practical ${g[0].toLowerCase()} tools with clear assumptions and instant results.`,items:g[1].split('|')}));
const calculators=[]; categories.forEach((c,ci)=>c.items.forEach((title,j)=>calculators.push({id:ci*10+j+1,slug:`${slugify(title)}-${ci*10+j+1}`,title,category:c.name,categoryId:c.id,description:`Calculate ${title.replace(/ Calculator| Converter/,'').toLowerCase()} values using the inputs and method shown below.`,keywords:`${title} ${c.name} ${title.toLowerCase().replace(' calculator','')}`,formula:`${c.name} calculation; see the method and assumptions displayed with the result.`,categoryIndex:ci,itemIndex:j})));
window.CalculatorHubCatalog = Object.freeze(calculators.map(x => Object.freeze({id:x.id,slug:x.slug,title:x.title,category:x.category}))); 
window.CalculatorHubCalculate = calc;
const fieldDefs = [
[['First number','Second number'],['Angle in degrees'],['Part','Whole'],['Numerator A','Denominator A','Numerator B','Denominator B'],['Decimal value'],['First quantity','Second quantity'],['A','B','C'],['Values (comma-separated)'],['Number','Decimal places'],['Minimum','Maximum']],
[['Principal','Annual rate (%)','Years','Compounds per year'],['Principal','Annual rate (%)','Years'],['Loan amount','Annual rate (%)','Months'],['Principal','Annual rate (%)','Months'],['Home price','Down payment','Annual rate (%)','Years'],['Initial value','Final value'],['Starting balance','Monthly deposit','Annual rate (%)','Months'],['Current amount','Inflation rate (%)','Years'],['Cost','Selling price'],['Original price','Discount (%)']],
[['Revenue','Total costs'],['Revenue','Cost of goods'],['Revenue','Expenses'],['Cost','Markup (%)'],['Profit','Selling price'],['Fixed costs','Price per unit','Variable cost per unit'],['Price','Tax rate (%)'],['Price','VAT rate (%)'],['Sale amount','Commission rate (%)'],['Units sold','Price per unit']],
[['Hourly pay','Hours per week','Weeks per year'],['Hourly rate','Hours per week','Weeks per year'],['Annual salary','Hours per week','Weeks per year'],['Hourly rate','Regular hours','Overtime hours','Overtime multiplier'],['Gross pay','Tax rate (%)','Other deductions'],['Monthly salary'],['Target annual income','Billable hours per week','Weeks per year','Overhead rate (%)'],['Annual salary','Benefits rate (%)','Payroll tax rate (%)'],['Start time (hours)','End time (hours)','Break (hours)'],['Daily pay','Leave days']],
[['Weight (kg)','Height (cm)'],['Weight (kg)','Height (cm)','Age','Sex (1 male, 0 female)'],['BMR','Activity multiplier'],['Waist (cm)','Height (cm)','Sex (1 male, 0 female)'],['Height (cm)','Sex (1 male, 0 female)'],['Weight (kg)','Activity multiplier'],['Weight (kg)','Protein g per kg'],['Weight (kg)','Activity level (ml/kg)'],['Waist (cm)','Height (cm)'],['Daily calories','Protein %','Carbs %','Fat %']],
[['Date of birth (YYYY-MM-DD)','As of date (YYYY-MM-DD)'],['Start date (YYYY-MM-DD)','End date (YYYY-MM-DD)'],['Start date (YYYY-MM-DD)','End date (YYYY-MM-DD)'],['Hours A','Minutes A','Hours B','Minutes B'],['Start time (hours)','End time (hours)'],['Target date (YYYY-MM-DD)','Current date (YYYY-MM-DD)'],['Birthday (YYYY-MM-DD)','Year'],['Start date (YYYY-MM-DD)','End date (YYYY-MM-DD)'],['Days'],['Time A (hours)','UTC offset A','UTC offset B']],
[['Value','From unit (m, km, mi, ft)','To unit (m, km, mi, ft)'],['Value','From unit (kg, g, lb, oz)','To unit (kg, g, lb, oz)'],['Value','From (C/F/K)','To (C/F/K)'],['Value','From (m2, ft2, acre)','To (m2, ft2, acre)'],['Value','From (L, ml, gal)','To (L, ml, gal)'],['Value','From (m/s, km/h, mph)','To (m/s, km/h, mph)'],['Value (Pa)','From (Pa, kPa, bar, psi)','To (Pa, kPa, bar, psi)'],['Value (J)','From (J, kJ, cal, kWh)','To (J, kJ, cal, kWh)'],['Value (W)','From (W, kW, hp)','To (W, kW, hp)'],['Value (bytes)','From (B, KB, MB, GB)','To (B, KB, MB, GB)']],
[['Wall length (m)','Wall height (m)','Coverage (m2/L)','Coats'],['Room length (m)','Room width (m)','Pack area (m2)','Waste (%)'],['Length (m)','Width (m)','Depth (m)'],['Wall area (m2)','Bricks per m2','Waste (%)'],['Area (m2)','Tile area (m2)','Waste (%)'],['Roof area (m2)','Pitch multiplier','Waste (%)'],['Length (m)','Height (m)','Opening area (m2)'],['Length (m)','Width (m)'],['Wall area (m2)','Roll coverage (m2)','Waste (%)'],['Fence perimeter (m)','Post spacing (m)']],
[['Grade points (comma-separated)','Credits (comma-separated)'],['Total grade points','Total credits'],['Points earned','Points possible'],['Correct answers','Total questions'],['Grade A (%)','Weight A (%)','Grade B (%)','Weight B (%)'],['Marks earned','Maximum marks'],['Current grade (%)','Weight completed (%)','Target final grade (%)','Final exam weight (%)'],['Tuition','Scholarship (%)'],['Study hours per day','Days'],['Classes attended','Total classes']],
[['Values (comma-separated)'],['Values (comma-separated)'],['Values (comma-separated)'],['Values (comma-separated)'],['Values (comma-separated)'],['Favorable outcomes','Total outcomes'],['Items n','Choose r'],['Items n','Choose r'],['Value','Mean','Standard deviation'],['Values (comma-separated)']],
[['Radius'],['Side A','Side B','Side C'],['Length','Width'],['Side'],['Base A','Base B','Height'],['Number of sides','Side length'],['Radius'],['Radius','Height'],['Radius','Height'],['Length','Width','Height']],
[['Mass (kg)','Acceleration (m/s2)'],['Distance (m)','Time (s)'],['Initial velocity','Final velocity','Time (s)'],['Velocity (m/s)','Time (s)'],['Force (N)','Distance (m)'],['Work (J)','Time (s)'],['Mass (kg)','Velocity (m/s)'],['Mass (kg)','Velocity (m/s)'],['Mass (kg)','Height (m)','Gravity (m/s2)'],['Mass (kg)','Volume (m3)']],
[['Voltage (V)','Current (A)','Resistance (ohms)'],['Current (A)','Resistance (ohms)'],['Voltage (V)','Resistance (ohms)'],['Voltage (V)','Current (A)'],['Voltage (V)','Current (A)'],['Power (W)','Hours per day','Cost per kWh','Days'],['Battery (Wh)','Load (W)'],['Voltage (V)','Current (A)'],['Resistances (ohms, comma-separated)'],['Resistances (ohms, comma-separated)']],
[['Binary A','Binary B','Operation (+ - * /)'],['Hex A','Hex B','Operation (+ - * /)'],['Octal A','Octal B','Operation (+ - * /)'],['Text'],['IPv4 address','Prefix bits'],['IPv4 address','Subnet mask or prefix'],['File size (MB)','Time (seconds)'],['File size (MB)','Speed (Mbps)'],['Value','Unit (B, KB, MB, GB, TB)'],['Diagonal (pixels)','Screen size (inches)']],
[['Clicks','Impressions'],['Spend','Clicks'],['Spend','Impressions'],['Spend','Conversions'],['Revenue','Ad spend'],['Conversions','Visitors'],['Interactions','Followers'],['Revenue per 1000 views','Views'],['Keyword count','Total words'],['Checks passed','Total checks']],
[['Distance (km)','Efficiency (km/L)','Fuel price per L'],['Distance (km)','Fuel used (L)'],['Distance (km)','Fuel cost','Other costs'],['Speed (km/h)','Time (hours)'],['Distance (km)','Time (hours)'],['Vehicle price','Down payment','Rate (%)','Months'],['Purchase price','Annual depreciation (%)','Years'],['Efficiency value','Unit (km/L, L/100km, mpg)'],['Distance (km)','Speed (km/h)'],['Fuel','Lodging','Tolls','Other']],
[['Original servings','Desired servings','Ingredient amount'],['Value','From unit (tsp, tbsp, cup, ml)','To unit (tsp, tbsp, cup, ml)'],['Ingredient cost','Portions','Markup (%)'],['Calories per serving','Servings'],['Value','From (C/F)','To (C/F)'],['Amount A','Ratio A','Ratio B'],['Original portions','Desired portions','Amount'],['Food cost','Guests','Cost per guest'],['Value','From (g, ml, cup, oz)','To (g, ml, cup, oz)'],['Food purchased (kg)','Food discarded (kg)']],
[['Area (m2)','Application rate (g/m2)'],['Area (m2)','Seeds per m2','Germination (%)'],['Bed width (m)','Plant spacing (m)'],['Length (m)','Width (m)'],['Area (m2)','Water depth (mm)','Efficiency (%)'],['Area (ha)','Yield per ha'],['Length (m)','Width (m)','Depth (m)'],['Area (m2)','Depth (cm)'],['Concentrate (ml)','Target dilution (1:n)'],['Yield (kg)','Selling price per kg','Costs']],
[['Coefficient a','Coefficient b','Value x'],['Coefficient a','Coefficient b'],['a','b','c'],['Value','Base'],['Base','Exponent'],['Matrix A (2x2: a,b,c,d)','Matrix B (2x2: a,b,c,d)'],['Polynomial coefficients (descending powers)','x'],['Polynomial coefficients (descending powers)','Lower x','Upper x','Intervals'],['Angle (degrees)'],['Value']]
];

fieldDefs.push(
[['Moles of solute (mol)','Solution volume (L)'],['Stock concentration','Stock volume (L)','Target concentration'],['Hydrogen ion concentration (mol/L)'],['Hydroxide ion concentration (mol/L)'],['Solute mass (mg)','Solution volume (L)'],['Solute mass (g)','Solution volume (L)'],['Moles (mol)','Temperature (K)','Volume (L)'],['Moles (mol)','Temperature (K)','Pressure (atm)'],['Actual yield','Theoretical yield'],['Molar absorptivity','Concentration (mol/L)','Path length (cm)']],
[['Distance (km)','Light speed (km/s)'],['Observed wavelength','Rest wavelength'],['Recession velocity (km/s)','Hubble constant (km/s/Mpc)'],['Central mass (kg)','Orbital radius (m)'],['Central mass (kg)','Distance from center (m)'],['Central mass (kg)','Orbital radius (m)'],['Physical size (m)','Distance (m)'],['Telescope focal length (mm)','Eyepiece focal length (mm)'],['Parallax angle (arcseconds)'],['Flux (W/m2)','Distance (m)']],
[['Force (N)','Lever arm (m)'],['Rotation speed (RPM)'],['Moment of inertia (kg m2)','Angular velocity (rad/s)'],['Force (N)','Area (m2)'],['Change in length (m)','Original length (m)'],['Stress (Pa)','Strain'],['Force (N)','Area (m2)'],['Input force (N)','Output piston area (m2)','Input piston area (m2)'],['Output force (N)','Input force (N)'],['Useful output work (J)','Input work (J)']],
[['Irradiance (W/m2)','Panel area (m2)','Efficiency (%)'],['Panel power (kW)','Peak sun hours'],['Battery energy (Wh)','Voltage (V)'],['Battery energy (Wh)','Depth of discharge (%)','Efficiency (%)','Load (W)'],['Air density (kg/m3)','Rotor area (m2)','Wind speed (m/s)','Power coefficient'],['Rotor radius (m)'],['Daily energy use (kWh)','Peak sun hours'],['Energy generated (kWh)','CO2 factor (kg/kWh)'],['Battery capacity (kWh)','Charger power (kW)'],['Battery energy (kWh)','Electricity price per kWh']],
[['Monthly rent','Property value'],['Net operating income','Property value'],['Annual cash flow','Cash invested'],['Property price','Floor area (sq ft)'],['Monthly rent','Floor area (sq ft)'],['Initial property value','Final property value','Years'],['Purchase price','Down payment (%)'],['Loan amount','Property value'],['Net operating income','Annual debt service'],['Property value','Annual gross rent']],
[['Length (cm)','Width (cm)','Height (cm)','Divisor'],['Length (in)','Width (in)','Height (in)','Divisor'],['Loaded volume','Container capacity'],['Chargeable weight','Rate per weight unit','Base fee'],['Total boxes','Boxes per pallet'],['Package length (cm)','Package width (cm)','Package height (cm)','Package quantity'],['Base freight cost','Fuel surcharge (%)'],['Distance (km)','Average speed (km/h)','Handling time (hours)'],['Cost of goods sold','Average inventory'],['Daily demand','Lead time (days)','Safety stock']],
[['Trials (n)','Successes (k)','Success probability (0–1)'],['Outcome A','Probability A','Outcome B','Probability B'],['Standard deviation','Mean'],['Standard deviation','Sample size'],['Z value','Standard deviation','Sample size'],['Z value','Population proportion','Margin of error'],['P(B given A)','P(A)','P(B)'],['Values below score','Total values'],['Value','Mean','Standard deviation'],['Average event rate','Event count (k)']],
[['Time (minutes)','Distance (km)'],['Distance (km)','Time (hours)'],['Distance in Cooper test (m)'],['Age (years)','Resting heart rate','Intensity (%)'],['Lift weight (kg)','Repetitions'],['MET value','Body weight (kg)','Duration (minutes)'],['Swim time (seconds)','Distance (meters)'],['Flight time (seconds)'],['Height (cm)','Weight (kg)'],['Cycling distance (km)','Time (hours)']],
[['Availability (%)','Performance (%)','Quality (%)'],['Defective units','Total units'],['Good units','Total units'],['Scrap units','Input units'],['Units produced','Time (hours)'],['Total production time (seconds)','Units produced'],['Available production time (minutes)','Customer demand (units)'],['Actual output','Design capacity'],['Good output mass','Input material mass'],['Total production cost','Units produced']],
[['Initial investment value','Final value','Years'],['Annual dividend per share','Share price'],['Net income','Shares outstanding'],['Share price','Earnings per share'],['Net profit','Investment cost'],['Initial investment','Annual cash flow'],['Present value','Annual rate (%)','Years'],['Future value','Annual rate (%)','Years'],['Nominal return (%)','Inflation rate (%)'],['Annual interest rate (%)']]
);

fieldDefs.push(["Activity amount","Emission factor (kg/unit)"],
["Emissions (kg CO2e)","Energy use (kWh)"],
["Direct water use (L)","Indirect water use (L)"],
["Rainfall (mm)","Roof area (m2)","Collection efficiency (%)"],
["Rainfall (mm)","Catchment area (m2)","Runoff coefficient"],
["Energy use (kWh)","Production output"],
["Diverted waste (kg)","Total waste (kg)"],
["Recycled waste (kg)","Total waste (kg)"],
["Total waste (kg)","Population"],
["Emissions (tonnes CO2e)","Offset cost per tonne"],
["Sound speed (m/s)","Frequency (Hz)"],
["Sound speed (m/s)","Wavelength (m)"],
["Sound level (dB)","Reference intensity (W/m2)"],
["Intensity (W/m2)","Reference intensity (W/m2)"],
["Sound speed (m/s)","Echo time (seconds)"],
["Source frequency (Hz)","Observer speed (m/s)","Source speed (m/s)"],
["Frequency A (Hz)","Frequency B (Hz)"],
["Sound pressure (Pa)","Reference pressure (Pa)"],
["Source intensity","Initial distance (m)","New distance (m)"],
["Incident intensity","Transmitted intensity"],
["Focal length (mm)","Aperture diameter (mm)"],
["F-number","Exposure time (seconds)"],
["Focal length (mm)","Crop factor"],
["Image width (pixels)","Image height (pixels)","Diagonal (inches)"],
["Image width (pixels)","Image height (pixels)"],
["Image width","Image height"],
["Image width (pixels)","Print resolution (PPI)"],
["Exposure time (seconds)"],
["Guide number","Flash distance (m)"],
["Focal length (mm)","F-number","Circle of confusion (mm)"],
["Water volume (L)","Time (seconds)"],
["Flow rate (L/s)","Time (seconds)"],
["Flow rate (m3/s)","Pipe area (m2)"],
["Water depth (m)"],
["Tank volume (L)","Flow rate (L/min)"],
["Water use (m3)","Price per m3"],
["Flow rate (L/s)","Head (m)","Efficiency (%)"],
["Rainfall (mm)","Duration (hours)"],
["Calcium (mg/L)","Magnesium (mg/L)"],
["Chlorine mass (g)","Water volume (L)"],
["Grade A","Weight A (%)","Grade B","Weight B (%)"],
["Total grade points","Total credits"],
["Marks obtained","Total marks"],
["Current grade (%)","Current course weight (%)","Target grade (%)","Final exam weight (%)"],
["Days present","Total class days"],
["Study hours per day","Study days per week"],
["Words read","Reading time (minutes)"],
["Total marks","Number of subjects"],
["Target grade (%)","Current grade (%)"],
["Study hours per day","Study days per week","Weeks per month"],
["Units completed","Work hours"],
["Total work units","Team productivity (units/hour)"],
["Productive hours","Available hours"],
["Earned schedule (days)","Planned schedule (days)"],
["Earned value","Actual cost"],
["Earned value","Planned value"],
["Earned value","Actual cost"],
["Fixed costs","Selling price per unit","Variable cost per unit"],
["Total output","Number of workers"],
["Orders fulfilled","Total orders"],
["Orders","Store visitors"],
["Total revenue","Number of orders"],
["Total revenue","Unique visitors"],
["Revenue","Cost of goods sold"],
["Original price","Discount (%)"],
["Unit cost","Markup (%)"],
["Pre-tax price","Tax rate (%)"],
["Shipping charged","Actual shipping cost"],
["Units sold","Units available at start"],
["Returned orders","Total orders"],
["Amount saved","Gross income"],
["Total expenses","Gross income"],
["Monthly debt payments","Gross monthly income"],
["Emergency savings","Monthly essential expenses"],
["Monthly discretionary budget","Days in budget period"],
["Total assets","Total liabilities"],
["Monthly income","Monthly expenses"],
["Savings target","Months to save"],
["Actual spending","Budgeted spending"],
["Total bill","Number of people"],
["Desired servings","Original servings"],
["Total recipe calories","Number of servings"],
["Ingredient quantity","Cost per unit"],
["Water weight (g)","Flour weight (g)"],
["Protein (g)","Carbs (g)","Fat (g)"],
["Wasted food (g)","Total food prepared (g)"],
["Price","Weight (g)"],
["Temperature (Fahrenheit)"],
["Ingredient weight (g)","Flour weight (g)"],
["Cooked weight (g)","Raw weight (g)"],
["Current (A)","Resistance (ohms)"],
["Voltage (V)","Resistance (ohms)"],
["Voltage (V)","Current (A)"],
["Voltage (V)","Current (A)"],
["Resistance A (ohms)","Resistance B (ohms)"],
["Resistance A (ohms)","Resistance B (ohms)"],
["Current (A)","Time (seconds)"],
["Capacitance (farads)","Voltage (V)"],
["Resistance (ohms)","Capacitance (farads)"],
["Battery voltage (V)","Capacity (Ah)"]);
fieldDefs.push(["Length (m)","Width (m)","Thickness (m)"],
["Slab area (m2)","Thickness (m)"],
["Concrete volume (m3)","Bag yield (litres)"],
["Rebar diameter (mm)","Rebar length (m)"],
["Rise (m)","Run (m)"],
["Rise (m)","Run (m)"],
["Length (m)","Width (m)","Depth (m)"],
["Road area (m2)","Asphalt thickness (m)","Asphalt density (tonnes/m3)"],
["Point load (N)","Beam length (mm)","Young modulus (N/mm2)","Second moment of area (mm4)"],
["Lateral pressure coefficient","Soil unit weight (kN/m3)","Wall height (m)"],
["Employee separations","Average headcount"],
["Employees retained","Starting headcount"],
["Absence days","Scheduled work days"],
["Total work hours","Standard full-time hours"],
["Overtime hours","Hourly pay","Overtime multiplier"],
["Recruitment costs","Number of hires"],
["Accepted offers","Offers made"],
["Annual revenue","Average employee count"],
["Total payroll","Total revenue"],
["Starting headcount","Ending headcount"],
["Distance (km)","Fuel used (L)"],
["Fuel used (L)","Distance (km)"],
["Trip distance (km)","Fuel economy (km/L)","Fuel price per litre"],
["Distance (km)","Average speed (km/h)"],
["Distance (km)","Travel time (hours)"],
["Average speed (km/h)","Travel time (hours)"],
["Passengers","Available seats"],
["Operating hours","Available hours"],
["Speed (m/s)","Friction coefficient"],
["Fuel used (L)","Emission factor (kg CO2/L)"],
["Claim probability (0–1)","Expected claim severity"],
["Claims paid","Premiums earned"],
["Operating expenses","Premiums earned"],
["Loss ratio (%)","Expense ratio (%)"],
["Claim amount","Deductible"],
["Eligible amount","Coinsurance rate (%)"],
["Eligible claim amount","Deductible","Copay"],
["Number of claims","Policy years"],
["Total claims paid","Number of claims"],
["Annual premium","Coverage amount"],
["Garden area (m2)","Soil depth (m)"],
["Garden area (m2)","Mulch depth (m)"],
["Garden area (m2)","Seed rate (g/m2)"],
["Lawn length (m)","Lawn width (m)"],
["Garden area (m2)","Plant spacing (m)"],
["Garden area (m2)","Fertilizer rate (kg/m2)"],
["Soil volume (L)","Compost volume (L)"],
["Water volume (L)","Flow rate (L/min)"],
["Garden length (m)","Garden width (m)"],
["Paved area (m2)","Paver area (m2)"],
["File size (MB)","Bandwidth (Mbps)"],
["Original file size (MB)","Compressed file size (MB)"],
["Current storage (GB)","Annual growth rate (%)","Years"],
["Storage used (GB)","Price per GB per month"],
["Total service hours","Downtime hours"],
["Total hours in period","Uptime (%)"],
["Cache hits","Cache misses"],
["Failed requests","Total requests"],
["Completed requests","Time (seconds)"],
["Concurrent users","Bandwidth per user (Mbps)","Concurrency factor (%)"],
["Ad clicks","Ad impressions"],
["Advertising spend","Number of clicks"],
["Advertising spend","Ad impressions"],
["Advertising spend","Conversions"],
["Revenue from ads","Advertising spend"],
["Bounced sessions","Total sessions"],
["Conversions","Total sessions"],
["Emails opened","Emails delivered"],
["Email clicks","Emails delivered"],
["Revenue","Ad impressions"],
["Total event budget","Guest count"],
["Guest count","Portions per guest"],
["Guest count","Seats per table"],
["Guest count","Venue capacity"],
["Tickets sold","Ticket price"],
["Tickets sold","Net price per ticket"],
["Event revenue","Event cost"],
["Event profit","Event revenue"],
["Guest count","Volunteers"],
["Registrations","Invitations sent"],
["Material mass (kg)","Material volume (m3)"],
["Material mass (kg)","Material density (kg/m3)"],
["Material density (kg/m3)","Material volume (m3)"],
["Sheet area (m2)","Thickness (m)","Material density (kg/m3)"],
["Cylinder radius (m)","Cylinder height (m)"],
["Pipe outer diameter (m)","Pipe inner diameter (m)","Pipe length (m)"],
["Expansion coefficient (1/°C)","Original length (m)","Temperature change (°C)"],
["Input material mass (kg)","Usable material mass (kg)"],
["Usable output (kg)","Input material (kg)"],
["Material quantity","Cost per unit"],
["Revenue","Cost of goods sold"],
["Selling price","Variable cost per unit"],
["Operating profit","Revenue"],
["Fixed costs","Contribution margin ratio (0–1)"],
["Unit cost","Markup (%)"],
["Original price","Discount (%)"],
["Previous sales","Current sales"],
["Marketing spend","New customers acquired"],
["Average revenue per month","Gross margin (%)","Customer lifetime (months)"],
["Customers lost","Starting customers"]);
const money=(n)=>Number.isFinite(n)?Number(n.toFixed(6)):n;
const nums=s=>{const parts=String(s).split(',');if(!parts.length||parts.some(x=>!x.trim()))throw Error('Enter a comma-separated list of numbers without empty items.');const values=parts.map(x=>Number(x.trim()));if(values.some(x=>!Number.isFinite(x)))throw Error('Every list item must be a valid finite number.');return values};
const parseDate=s=>{const d=new Date(`${s}T00:00:00Z`);if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||Number.isNaN(+d)||d.toISOString().slice(0,10)!==s)throw Error('Enter a valid date in YYYY-MM-DD format.');return d};
const positive=(x,label='Value')=>{if(!Number.isFinite(x)||x<=0)throw Error(`${label} must be greater than zero.`);return x};
function calc(id,v){const n=id-1,cat=Math.floor(n/10),i=n%10,a=v.a,b=v.b,c=v.c,d=v.d; const arr=()=>nums(v.aRaw); const result=(value,unit='')=>({value:money(value),unit});
// Ten meaningful methods per category; category/position uniquely selects one calculation.
switch(cat){
case 0: return [
  ()=>result(a+b),
  ()=>result(Math.sin(a*Math.PI/180)),
  ()=>{if(b===0)throw Error('Whole must not be zero.');return result(100*a/b,'%')},
  ()=>{if(b===0||d===0)throw Error('Fraction denominators must not be zero.');return result(a/b+c/d)},
  ()=>result(a),
  ()=>{if(b===0)throw Error('Second quantity must not be zero.');return result(a/b,'ratio')},
  ()=>{if(b===0)throw Error('B must not be zero.');return result(a*c/b)},
  ()=>{const x=arr();return result(x.reduce((s,z)=>s+z,0)/x.length)},
  ()=>{if(!Number.isInteger(b)||b<0||b>12)throw Error('Decimal places must be an integer from 0 to 12.');return result(Number(a.toFixed(b)))},
  ()=>{const min=Math.ceil(a),max=Math.floor(b);if(min>max)throw Error('The integer minimum must not exceed the integer maximum.');return result(Math.floor(Math.random()*(max-min+1))+min)}
][i]();
case 1: return [
  ()=>{positive(d,'Compounds per year');if(!Number.isInteger(d))throw Error('Compounds per year must be an integer.');return result(a*(Math.pow(1+b/100/d,d*c)-1),'interest')},
  ()=>result(a*b/100*c,'interest'),
  ()=>{positive(c,'Months');const r=b/1200;return result(r===0?a/c:a*r/(1-Math.pow(1+r,-c)),'per month')},
  ()=>{positive(c,'Months');const r=b/1200;return result(r===0?a/c:a*r/(1-Math.pow(1+r,-c)),'per month')},
  ()=>{const loan=a-b;positive(d,'Years');const r=c/1200,n=d*12;return result(r===0?loan/n:loan*r/(1-Math.pow(1+r,-n)),'per month')},
  ()=>{if(a===0)throw Error('Initial value must not be zero.');return result((b-a)/a*100,'% return')},
  ()=>{const r=c/1200,g=Math.pow(1+r,d);return result(a*g+b*(r===0?d:(g-1)/r),'future balance estimate')},
  ()=>result(a/Math.pow(1+b/100,c),'today equivalent'),
  ()=>result(b-a,'profit/loss'),
  ()=>result(a*(1-b/100),'discounted price')
][i]();
case 2: return [
  ()=>result(a-b),
  ()=>result(a-b,'gross profit'),
  ()=>result(a-b,'net profit'),
  ()=>result(a*(1+b/100),'selling price'),
  ()=>{if(b===0)throw Error('Selling price must not be zero.');return result(a/b*100,'% margin')},
  ()=>{if(b<=c)throw Error('Price per unit must exceed variable cost.');return result(a/(b-c),'units')},
  ()=>result(a*(1+b/100),'total'),
  ()=>result(a*(1+b/100),'VAT inclusive'),
  ()=>result(a*b/100,'commission'),
  ()=>result(a*b,'revenue')
][i]();
case 3: return [
  ()=>result(a*b*c,'annual gross'),
  ()=>result(a*b*c,'annual gross'),
  ()=>{positive(b,'Hours per week');positive(c,'Weeks per year');return result(a/(b*c),'hourly')},
  ()=>result(a*(b+c*d),'total pay'),
  ()=>result(a*(1-b/100)-c,'net pay estimate'),
  ()=>result(a*12,'annual salary'),
  ()=>{positive(b,'Billable hours per week');positive(c,'Weeks per year');return result(a/(b*c)*(1+d/100),'hourly rate')},
  ()=>result(a*(1+b/100+c/100),'estimated annual cost'),
  ()=>result((b-a+24)%24-c,'hours'),
  ()=>result(a*b,'leave pay')
][i]();
case 4: return [
  ()=>{positive(b,'Height');return result(a/Math.pow(b/100,2),'kg/m²')},
  ()=>{if(d!==0&&d!==1)throw Error('Sex must be 1 (male) or 0 (female).');return result(10*a+6.25*b-5*c+(d===1?5:-161),'kcal/day estimate')},
  ()=>result(a*b,'kcal/day estimate'),
  ()=>{positive(a,'Waist');positive(b,'Height');if(c!==0&&c!==1)throw Error('Sex must be 1 (male) or 0 (female).');return result((c===1?64:76)-20*(b/a),'RFM body-fat estimate (%)')},
  ()=>result(22*Math.pow(a/100,2),'kg at BMI 22'),
  ()=>result(a*24*b,'kcal/day estimate'),
  ()=>result(a*b,'g/day'),
  ()=>result(a*b,'ml/day estimate'),
  ()=>{positive(b,'Height');return result(a/b,'waist/height ratio')},
  ()=>{if(Math.abs(b+c+d-100)>1e-6)throw Error('Protein, carbohydrate, and fat percentages must total 100%.');return result('Protein '+money(a*b/400)+' g; carbs '+money(a*c/400)+' g; fat '+money(a*d/900)+' g','daily macros')}
][i]();
case 5: return [
  ()=>{const birth=parseDate(v.aRaw),as=parseDate(v.bRaw);if(as<birth)throw Error('As-of date must not be before date of birth.');let years=as.getUTCFullYear()-birth.getUTCFullYear();if(as<new Date(Date.UTC(as.getUTCFullYear(),birth.getUTCMonth(),birth.getUTCDate())))years--;return result(years,'years')},
  ()=>result((parseDate(v.bRaw)-parseDate(v.aRaw))/86400000,'days'),
  ()=>result(Math.abs((parseDate(v.bRaw)-parseDate(v.aRaw))/86400000),'days'),
  ()=>result((a*60+b+c*60+d)/60,'hours'),
  ()=>result((b-a+24)%24,'hours'),
  ()=>result((parseDate(v.aRaw)-parseDate(v.bRaw))/86400000,'days remaining'),
  ()=>{const date=parseDate(v.aRaw),year=Number(v.bRaw);if(!Number.isInteger(year)||year<1||year>9999)throw Error('Enter a valid year.');return result((Date.UTC(year,date.getUTCMonth(),date.getUTCDate())-Date.UTC(year,0,1))/86400000+1,'day of year')},
  ()=>{let days=0,start=parseDate(v.aRaw),end=parseDate(v.bRaw);for(let t=+start;t<+end;t+=86400000){const day=new Date(t).getUTCDay();if(day!==0&&day!==6)days++}return result(days,'weekdays')},
  ()=>result(a/7,'weeks'),
  ()=>result(a-b+c,'local hours')
][i]();
case 6: {
  const unitSets=[['m',1],['km',1000],['mi',1609.344],['ft',.3048]],weights=[['kg',1],['g',.001],['lb',.45359237],['oz',.028349523125]],areas=[['m2',1],['ft2',.09290304],['acre',4046.8564224]],vols=[['L',1],['ml',.001],['gal',3.785411784]],speeds=[['m/s',1],['km/h',1/3.6],['mph',.44704]],press=[['Pa',1],['kPa',1000],['bar',100000],['psi',6894.757293]],energies=[['J',1],['kJ',1000],['cal',4.184],['kWh',3600000]],powers=[['W',1],['kW',1000],['hp',745.699872]],bytes=[['B',1],['KB',1000],['MB',1e6],['GB',1e9]];
  if(i===2){const f=(x,u)=>u==='C'?x:u==='F'?(x-32)*5/9:x-273.15,t=(x,u)=>u==='C'?x:u==='F'?x*9/5+32:x+273.15;if(!['C','F','K'].includes(v.bRaw)||!['C','F','K'].includes(v.cRaw))throw Error('Use C, F, or K units.');const out=t(f(a,v.bRaw),v.cRaw);if(v.cRaw==='K'&&out<0)throw Error('Temperature cannot be below absolute zero.');return result(out,v.cRaw)}
  const list=[unitSets,weights,null,areas,vols,speeds,press,energies,powers,bytes][i],map=Object.fromEntries(list);
  if(!(v.bRaw in map)||!(v.cRaw in map))throw Error('Choose a listed unit (see field labels).');
  return result(a*map[v.bRaw]/map[v.cRaw],v.cRaw)
}
case 7: return [
  ()=>{positive(c,'Coverage');positive(d,'Coats');return result(a*b*d/c,'liters')},
  ()=>{positive(c,'Pack area');return result(Math.ceil(a*b*(1+d/100)/c),'packs')},
  ()=>result(a*b*c,'m³'),
  ()=>result(a*b*(1+c/100),'bricks'),
  ()=>{positive(b,'Tile area');return result(Math.ceil(a/b*(1+c/100)),'tiles')},
  ()=>result(a*b*(1+c/100),'m²'),
  ()=>result(Math.max(0,a*b-c),'m²'),
  ()=>result(a*b,'m²'),
  ()=>{positive(b,'Roll coverage');return result(Math.ceil(a/b*(1+c/100)),'rolls')},
  ()=>{positive(b,'Post spacing');return result(Math.ceil(a/b)+1,'posts')}
][i]();
case 8: return [
  ()=>{const g=nums(v.aRaw),cr=nums(v.bRaw);if(g.length!==cr.length||!g.length||cr.some(x=>x<=0))throw Error('Enter matching grade and credit lists.');return result(g.reduce((s,x,k)=>s+x*cr[k],0)/cr.reduce((s,x)=>s+x,0),'GPA')},
  ()=>{positive(b,'Total credits');return result(a/b,'CGPA')},
  ()=>{positive(b,'Points possible');return result(a/b*100,'%')},
  ()=>{positive(b,'Total questions');return result(a/b*100,'%')},
  ()=>{if(b+d===0)throw Error('Total weights must not be zero.');return result((a*b+c*d)/(b+d),'% weighted')},
  ()=>{positive(b,'Maximum marks');return result(a/b*100,'%')},
  ()=>{positive(d,'Final exam weight');return result((c-a*b/100)/d*100,'% needed on final')},
  ()=>result(a*b/100,'award'),
  ()=>result(a*b,'hours'),
  ()=>{positive(b,'Total classes');return result(a/b*100,'% attendance')}
][i]();
case 9: {
  if(i===5){if(b<=0||a<0||a>b)throw Error('Favorable outcomes must be between zero and total outcomes.');return result(a/b,'probability')}
  if(i===6)return result(fact(a)/fact(a-b),'permutations');
  if(i===7)return result(fact(a)/(fact(b)*fact(a-b)),'combinations');
  if(i===8){positive(c,'Standard deviation');return result((a-b)/c,'z-score')}
  const x=arr().sort((p,q)=>p-q);if(!x.length)throw Error('Enter comma-separated numbers.');
  const mean=x.reduce((s,z)=>s+z,0)/x.length,variance=x.reduce((s,z)=>s+(z-mean)**2,0)/x.length;
  return [()=>result(mean),()=>result(x.length%2?x[(x.length-1)/2]:(x[x.length/2-1]+x[x.length/2])/2),()=>{const freq=new Map();x.forEach(z=>freq.set(z,(freq.get(z)||0)+1));const max=Math.max(...freq.values());return result([...freq].filter(q=>q[1]===max).map(q=>q[0]).join(', '),'mode')},()=>result(Math.sqrt(variance),'population SD'),()=>result(variance,'population variance'),null,null,null,null,()=>result(x[x.length-1]-x[0])][i]()
}
case 10: return [
  ()=>result(Math.PI*a*a,'area; circumference '+money(2*Math.PI*a)),
  ()=>{if(a+b<=c||a+c<=b||b+c<=a)throw Error('Side lengths must satisfy triangle inequality.');const s=(a+b+c)/2;return result(Math.sqrt(s*(s-a)*(s-b)*(s-c)),'area')},
  ()=>result(a*b,'area; perimeter '+money(2*(a+b))),
  ()=>result(a*a,'area; perimeter '+money(4*a)),
  ()=>result((a+b)*c/2,'area'),
  ()=>{if(!Number.isInteger(a)||a<3)throw Error('A regular polygon needs at least 3 sides.');positive(b,'Side length');return result(a*b*b/(4*Math.tan(Math.PI/a)),'area of regular polygon')},
  ()=>result(4*Math.PI*a**3/3,'volume'),
  ()=>result(Math.PI*a*a*b,'volume'),
  ()=>result(Math.PI*a*a*b/3,'volume'),
  ()=>result(a*b*c,'volume')
][i]();
case 11: return [
  ()=>result(a*b,'N'),
  ()=>{positive(b,'Time');return result(a/b,'m/s')},
  ()=>{positive(c,'Time');return result((b-a)/c,'m/s²')},
  ()=>result(a*b,'m'),
  ()=>result(a*b,'J'),
  ()=>{positive(b,'Time');return result(a/b,'W')},
  ()=>result(a*b,'kg·m/s'),
  ()=>result(.5*a*b*b,'J'),
  ()=>result(a*b*c,'J'),
  ()=>{positive(b,'Volume');return result(a/b,'kg/m³')}
][i]();
case 12: return [
  ()=>{if(Math.abs(a-b*c)>1e-6)throw Error('Inputs do not satisfy V = I × R.');return result(a,'V')},
  ()=>result(a*b,'V'),
  ()=>{if(b===0)throw Error('Resistance must not be zero.');return result(a/b,'A')},
  ()=>{if(b===0)throw Error('Current must not be zero.');return result(a/b,'Ω')},
  ()=>result(a*b,'W'),
  ()=>result(a*b*c*d/1000,'cost'),
  ()=>{positive(b,'Load');return result(a/b,'hours')},
  ()=>{if(b===0)throw Error('Current must not be zero.');return result(a/b,'Ω')},
  ()=>result(nums(v.aRaw).reduce((s,x)=>s+x,0),'Ω total'),
  ()=>{const x=nums(v.aRaw);if(x.some(z=>z<=0))throw Error('Resistances must be positive.');return result(1/x.reduce((s,z)=>s+1/z,0),'Ω total')}
][i]();
case 13: return [
  ()=>digital(v.aRaw,v.bRaw,2,v.cRaw),
  ()=>digital(v.aRaw,v.bRaw,16,v.cRaw),
  ()=>digital(v.aRaw,v.bRaw,8,v.cRaw),
  ()=>{const s=String(v.aRaw||'');if([...s].some(ch=>ch.codePointAt(0)>127))throw Error('Enter ASCII characters only.');return result([...s].map(ch=>ch.charCodeAt(0)).join(' '),'ASCII codes')},
  ()=>subnet(v.aRaw,v.bRaw),
  ()=>subnet(v.aRaw,v.bRaw),
  ()=>{positive(b,'Time');return result(a*8/b,'Mbps')},
  ()=>{positive(b,'Speed');return result(a*8/b,'seconds at Mbps')},
  ()=>{const f={B:1,KB:1e3,MB:1e6,GB:1e9,TB:1e12};if(!f[v.bRaw])throw Error('Use B, KB, MB, GB, or TB.');return result(a*f[v.bRaw],'bytes')},
  ()=>{positive(b,'Screen size');return result(a/b,'pixels per inch')}
][i]();
case 14: return [
  ()=>{positive(b,'Impressions');return result(a/b*100,'%')},
  ()=>{positive(b,'Clicks');return result(a/b,'cost/click')},
  ()=>{positive(b,'Impressions');return result(a/b*1000,'cost/1000 impressions')},
  ()=>{positive(b,'Conversions');return result(a/b,'cost/conversion')},
  ()=>{if(b===0)throw Error('Ad spend must not be zero.');return result(a/b,'ROAS')},
  ()=>{positive(b,'Visitors');return result(a/b*100,'%')},
  ()=>{positive(b,'Followers');return result(a/b*100,'%')},
  ()=>result(a*b/1000,'revenue'),
  ()=>{positive(b,'Total words');return result(a/b*100,'%')},
  ()=>{positive(b,'Total checks');return result(a/b*100,'% score')}
][i]();
case 15: return [
  ()=>{positive(b,'Fuel efficiency');return result(a/b*c,'cost')},
  ()=>{positive(b,'Fuel used');return result(a/b,'km/L')},
  ()=>result(b+c,'total cost'),
  ()=>result(a*b,'km'),
  ()=>{positive(b,'Time');return result(a/b,'km/h')},
  ()=>{const loan=a-b;positive(d,'Months');const r=c/1200;return result(r===0?loan/d:loan*r/(1-Math.pow(1+r,-d)),'monthly payment')},
  ()=>result(a*Math.pow(1-b/100,c),'value'),
  ()=>{positive(a,'Efficiency value');return result(v.bRaw==='L/100km'?100/a:v.bRaw==='mpg'?a*2.35215:a,'converted efficiency')},
  ()=>{positive(b,'Speed');return result(a/b,'hours')},
  ()=>result(a+b+c+d,'total budget')
][i]();
case 16: return [
  ()=>{positive(a,'Original servings');return result(c*b/a,'scaled ingredient')},
  ()=>{const f={tsp:4.92892,tbsp:14.7868,cup:236.588,ml:1};if(!f[v.bRaw]||!f[v.cRaw])throw Error('Use tsp, tbsp, cup, or ml.');return result(a*f[v.bRaw]/f[v.cRaw],v.cRaw)},
  ()=>{positive(b,'Portions');return result(a*(1+c/100)/b,'cost per portion')},
  ()=>result(a*b,'meal calories'),
  ()=>{if(!['C','F'].includes(v.bRaw)||!['C','F'].includes(v.cRaw))throw Error('Use C or F units.');return result(v.bRaw==='C'?a*9/5+32:(a-32)*5/9,v.cRaw)},
  ()=>{if(b===0)throw Error('Ratio A must not be zero.');return result(a*c/b,'scaled amount')},
  ()=>{positive(a,'Original portions');return result(c*b/a,'scaled portion')},
  ()=>result(a+b*c,'catering total'),
  ()=>{const mass={g:1,oz:28.3495},volume={ml:1,cup:240};if(mass[v.bRaw]&&mass[v.cRaw])return result(a*mass[v.bRaw]/mass[v.cRaw],v.cRaw);if(volume[v.bRaw]&&volume[v.cRaw])return result(a*volume[v.bRaw]/volume[v.cRaw],v.cRaw);throw Error('Weight and volume units cannot be interconverted without an ingredient density. Convert g↔oz or ml↔cup.')},
  ()=>{if(a===0)throw Error('Food purchased must not be zero.');return result(b/a*100,'% waste')}
][i]();
case 17: return [
  ()=>result(a*b/1000,'kg'),
  ()=>{positive(c,'Germination rate');if(c>100)throw Error('Germination rate cannot exceed 100%.');return result(a*b/(c/100),'seeds required')},
  ()=>{positive(b,'Plant spacing');return result(a/b,'plants per row')},
  ()=>result(a*b,'m²'),
  ()=>{positive(c,'Irrigation efficiency');if(c>100)throw Error('Efficiency cannot exceed 100%.');return result(a*b/(c/100),'liters')},
  ()=>result(a*b,'kg'),
  ()=>result(a*b*c,'m³'),
  ()=>result(a*b/100,'m³'),
  ()=>result(a*b,'ml water'),
  ()=>result(a*b-c,'net profit')
][i]();
case 18: return [
  ()=>result(a*c+b,'ax + b'),
  ()=>{if(a===0)throw Error('Coefficient a must not be zero.');return result(-b/a,'x')},
  ()=>{if(a===0)throw Error('Coefficient a must not be zero for a quadratic equation.');const disc=b*b-4*a*c;if(disc<0)throw Error('No real roots (discriminant is negative).');return result((-b+Math.sqrt(disc))/(2*a),'root 1; root 2 '+money((-b-Math.sqrt(disc))/(2*a)))},
  ()=>{positive(a,'Value');positive(b,'Logarithm base');if(b===1)throw Error('Logarithm base cannot equal 1.');return result(Math.log(a)/Math.log(b),'log base '+b)},
  ()=>result(Math.pow(a,b)),
  ()=>{const x=nums(v.aRaw),y=nums(v.bRaw);if(x.length!==4||y.length!==4)throw Error('Enter 4 comma-separated values per 2×2 matrix.');return result((x[0]+y[0])+', '+(x[1]+y[1])+'; '+(x[2]+y[2])+', '+(x[3]+y[3]),'matrix sum')},
  ()=>{const p=nums(v.aRaw),degree=p.length-1;return result(p.reduce((s,z,k)=>{const power=degree-k;return power>0?s+z*power*Math.pow(b,power-1):s},0),'derivative value')},
  ()=>{const p=nums(v.aRaw),primitive=x=>p.reduce((s,z,k)=>s+z*(Math.pow(x,p.length-k)/(p.length-k)),0);return result(primitive(c)-primitive(b),'definite integral')},
  ()=>result(Math.sin(a*Math.PI/180),'sin(angle)'),
  ()=>result(a===0?'0':a.toExponential(6),'scientific notation')
][i]();
case 19: return [
  ()=>{positive(c,'Roommates');return result((a+b)/c,'per person')},
  ()=>result(a-b,'remaining'),
  ()=>result(a-b,'remaining'),
  ()=>{positive(c,'People');return result(a*(1+b/100)/c,'per person including tip')},
  ()=>result(a-b,'remaining budget'),
  ()=>result(a*(v.bRaw==='dog'?7:4),'human-year estimate'),
  ()=>{if(b<=0||a<0||a>b)throw Error('Favorable outcomes must be between zero and total outcomes.');return result(a/b,'probability')},
  ()=>result(a*b,'total cost'),
  ()=>result(a-b,'assets minus liabilities'),
  ()=>{positive(c,'Monthly savings');return result(Math.max(0,(b-a)/c),'months to goal')}
][i]();

case 20: return [
  ()=>{positive(b,'Solution volume');return result(a/b,'mol/L')},
  ()=>{positive(c,'Target concentration');return result(a*b/c,'L final solution')},
  ()=>{positive(a,'Hydrogen ion concentration');return result(-Math.log10(a),'pH')},
  ()=>{positive(a,'Hydroxide ion concentration');return result(-Math.log10(a),'pOH')},
  ()=>{positive(b,'Solution volume');return result(a/b,'ppm (mg/L)')},
  ()=>{positive(b,'Solution volume');return result(a/b,'g/L')},
  ()=>{positive(c,'Volume');return result(a*.082057*b/c,'atm')},
  ()=>{positive(c,'Pressure');return result(a*.082057*b/c,'L')},
  ()=>{positive(b,'Theoretical yield');return result(a/b*100,'% yield')},
  ()=>result(a*b*c,'absorbance')
][i]();
case 21: return [
  ()=>{positive(b,'Light speed');return result(a/b,'seconds')},
  ()=>{positive(b,'Rest wavelength');return result((a-b)/b,'redshift z')},
  ()=>{positive(b,'Hubble constant');return result(a/b,'Mpc')},
  ()=>{positive(b,'Orbital radius');return result(Math.sqrt(6.67430e-11*a/b),'m/s')},
  ()=>{positive(b,'Distance from center');return result(Math.sqrt(2*6.67430e-11*a/b),'m/s')},
  ()=>{positive(a,'Central mass');positive(b,'Orbital radius');return result(2*Math.PI*Math.sqrt(Math.pow(b,3)/(6.67430e-11*a)),'seconds')},
  ()=>{positive(b,'Distance');return result(a/b*180/Math.PI,'degrees')},
  ()=>{positive(b,'Eyepiece focal length');return result(a/b,'magnification')},
  ()=>{positive(a,'Parallax angle');return result(1/a,'parsecs')},
  ()=>result(4*Math.PI*b*b*a,'W')
][i]();
case 22: return [
  ()=>result(a*b,'N·m'),
  ()=>result(a*2*Math.PI/60,'rad/s'),
  ()=>result(.5*a*b*b,'J'),
  ()=>{positive(b,'Area');return result(a/b,'Pa')},
  ()=>{positive(b,'Original length');return result(a/b,'strain')},
  ()=>{if(b===0)throw Error('Strain must not be zero.');return result(a/b,'Pa')},
  ()=>{positive(b,'Area');return result(a/b,'Pa')},
  ()=>{positive(c,'Input piston area');return result(a*b/c,'N')},
  ()=>{if(b===0)throw Error('Input force must not be zero.');return result(a/b,'mechanical advantage')},
  ()=>{if(b===0)throw Error('Input work must not be zero.');return result(a/b*100,'% efficiency')}
][i]();
case 23: return [
  ()=>result(a*b*c/100,'W'),
  ()=>result(a*b,'kWh/day'),
  ()=>{positive(b,'Voltage');return result(a/b,'Ah')},
  ()=>{positive(d,'Load');return result(a*(b/100)*(c/100)/d,'hours')},
  ()=>result(.5*a*b*Math.pow(c,3)*d,'W'),
  ()=>result(Math.PI*a*a,'m²'),
  ()=>{positive(b,'Peak sun hours');return result(a/b,'kW')},
  ()=>result(a*b,'kg CO2 avoided'),
  ()=>{positive(b,'Charger power');return result(a/b,'hours')},
  ()=>result(a*b,'cost')
][i]();
case 24: return [
  ()=>{positive(b,'Property value');return result(a*12/b*100,'% gross yield')},
  ()=>{positive(b,'Property value');return result(a/b*100,'% cap rate')},
  ()=>{positive(b,'Cash invested');return result(a/b*100,'% cash-on-cash')},
  ()=>{positive(b,'Floor area');return result(a/b,'price/sq ft')},
  ()=>{positive(b,'Floor area');return result(a/b,'rent/sq ft')},
  ()=>{positive(a,'Initial property value');positive(c,'Years');return result((Math.pow(b/a,1/c)-1)*100,'% CAGR')},
  ()=>result(a*b/100,'down payment'),
  ()=>{positive(b,'Property value');return result(a/b*100,'% LTV')},
  ()=>{positive(b,'Debt service');return result(a/b,'DSCR')},
  ()=>{positive(b,'Annual gross rent');return result(a/b,'GRM')}
][i]();
case 25: return [
  ()=>{positive(d,'Divisor');return result(a*b*c/d,'kg volumetric weight')},
  ()=>{positive(d,'Divisor');return result(a*b*c/d,'lb dimensional weight')},
  ()=>{positive(b,'Container capacity');return result(a/b*100,'% utilization')},
  ()=>result(a*b+c,'shipping cost'),
  ()=>{positive(b,'Boxes per pallet');return result(Math.ceil(a/b),'pallets')},
  ()=>result(a*b*c*d/1e6,'m³ total volume'),
  ()=>result(a*b/100,'fuel surcharge'),
  ()=>{positive(b,'Average speed');return result(a/b+c,'hours')},
  ()=>{positive(b,'Average inventory');return result(a/b,'turns/year')},
  ()=>result(a*b+c,'units reorder point')
][i]();
case 26: return [
  ()=>{if(!Number.isInteger(a)||!Number.isInteger(b)||b<0||b>a||c<0||c>1)throw Error('Use integer trials, valid successes, and probability from 0 to 1.');return result(fact(a)/(fact(b)*fact(a-b))*Math.pow(c,b)*Math.pow(1-c,a-b),'probability')},
  ()=>result(a*b+c*d,'expected value'),
  ()=>{positive(b,'Mean');return result(a/b*100,'% CV')},
  ()=>{positive(b,'Sample size');return result(a/Math.sqrt(b),'standard error')},
  ()=>{positive(c,'Sample size');return result(a*b/Math.sqrt(c),'margin of error')},
  ()=>{if(b<=0||b>=1)throw Error('Population proportion must be between 0 and 1.');positive(c,'Margin of error');return result(a*a*b*(1-b)/(c*c),'required sample size')},
  ()=>{positive(c,'P(B)');return result(a*b/c,'posterior probability')},
  ()=>{positive(b,'Total values');return result(a/b*100,'% percentile rank')},
  ()=>{positive(c,'Standard deviation');return result((a-b)/c,'z-score')},
  ()=>{if(!Number.isInteger(b)||b<0||b>170)throw Error('Event count must be an integer from 0 to 170.');positive(a,'Average event rate');return result(Math.exp(-a)*Math.pow(a,b)/fact(b),'probability')}
][i]();
case 27: return [
  ()=>{positive(b,'Distance');return result(a/b,'min/km')},
  ()=>{positive(b,'Time');return result(a/b,'km/h')},
  ()=>result((a-504.9)/44.73,'ml/kg/min estimate'),
  ()=>{const max=220-a;return result((max-b)*c/100+b,'bpm')},
  ()=>result(a*(1+b/30),'kg estimated 1RM'),
  ()=>result(a*3.5*b/200*c,'kcal'),
  ()=>{positive(b,'Swim distance');return result(a/b*100,'seconds per 100 m')},
  ()=>result(9.80665*a*a/8,'meters'),
  ()=>{positive(a,'Height');positive(b,'Weight');return result(Math.sqrt(a*b/3600),'m²')},
  ()=>{positive(b,'Time');return result(a/b,'km/h')}
][i]();
case 28: return [
  ()=>result(a*b*c/10000,'% OEE'),
  ()=>{positive(b,'Total units');return result(a/b*100,'% defects')},
  ()=>{positive(b,'Total units');return result(a/b*100,'% first-pass yield')},
  ()=>{positive(b,'Input units');return result(a/b*100,'% scrap')},
  ()=>{positive(b,'Time');return result(a/b,'units/hour')},
  ()=>{positive(b,'Units produced');return result(a/b,'seconds/unit')},
  ()=>{positive(b,'Customer demand');return result(a/b,'minutes/unit')},
  ()=>{positive(b,'Design capacity');return result(a/b*100,'% utilization')},
  ()=>{positive(b,'Input material mass');return result(a/b*100,'% material yield')},
  ()=>{positive(b,'Units produced');return result(a/b,'cost/unit')}
][i]();
case 29: return [
  ()=>{positive(a,'Initial value');positive(c,'Years');return result((Math.pow(b/a,1/c)-1)*100,'% CAGR')},
  ()=>{positive(b,'Share price');return result(a/b*100,'% dividend yield')},
  ()=>{positive(b,'Shares outstanding');return result(a/b,'earnings/share')},
  ()=>{if(b===0)throw Error('Earnings per share must not be zero.');return result(a/b,'P/E ratio')},
  ()=>{if(b===0)throw Error('Investment cost must not be zero.');return result(a/b*100,'% ROI')},
  ()=>{positive(b,'Annual cash flow');return result(a/b,'years to payback')},
  ()=>result(a*Math.pow(1+b/100,c),'future value'),
  ()=>result(a/Math.pow(1+b/100,c),'present value'),
  ()=>result(((1+a/100)/(1+b/100)-1)*100,'% real return'),
  ()=>{positive(a,'Annual interest rate');return result(72/a,'years to double')}
][i]();

case 30:return [()=>result(a*b,'kg CO2e'),()=>{positive(b,'Energy use');return result(a/b,'kg CO2e/kWh')},()=>result(a+b,'L'),()=>result(a*b*c/100000,'m3 collected'),()=>result(a*b*c/1000,'m3 runoff'),()=>{positive(b,'Production output');return result(a/b,'kWh/unit')},()=>{positive(b,'Total waste');return result(a/b*100,'% diverted')},()=>{positive(b,'Total waste');return result(a/b*100,'% recycled')},()=>{positive(b,'Population');return result(a/b,'kg/person')},()=>result(a*b,'cost')][i]();
case 31:return [()=>{positive(b,'Frequency');return result(a/b,'m')},()=>{positive(b,'Wavelength');return result(a/b,'Hz')},()=>result(b*Math.pow(10,a/10),'W/m2'),()=>{positive(b,'Reference intensity');positive(a,'Intensity');return result(10*Math.log10(a/b),'dB')},()=>result(a*b/2,'m'),()=>{if(a<=0||a<=c)throw Error('Source frequency must be positive and greater than source speed.');positive(d,'Sound speed');if(d<=c)throw Error('Sound speed must exceed source speed.');return result(a*(d+b)/(d-c),'Hz')},()=>result(Math.abs(a-b),'Hz'),()=>{positive(b,'Reference pressure');positive(a,'Sound pressure');return result(20*Math.log10(a/b),'dB SPL')},()=>{positive(c,'New distance');return result(a*Math.pow(b/c,2),'intensity')},()=>{positive(b,'Transmitted intensity');positive(a,'Incident intensity');return result(10*Math.log10(a/b),'dB')}][i]();
case 32:return [()=>{positive(b,'Aperture diameter');return result(a/b,'f-number')},()=>{positive(b,'Exposure time');positive(a,'F-number');return result(Math.log2(a*a/b),'EV')},()=>result(a*b,'mm equivalent'),()=>{positive(c,'Diagonal');return result(Math.sqrt(a*a+b*b)/c,'PPI')},()=>result(a*b/1e6,'megapixels'),()=>{positive(b,'Image height');return result(a/b,'aspect ratio')},()=>{positive(b,'Print resolution');return result(a/b,'inches')},()=>{positive(a,'Exposure time');return result(1/a,'1/seconds')},()=>{positive(b,'Flash distance');return result(a/b,'f-number')},()=>{positive(b,'F-number');positive(c,'Circle of confusion');return result(a*a/(b*c)+a,'mm')}][i]();
case 33:return [()=>{positive(b,'Time');return result(a/b,'L/s')},()=>result(a*b,'L'),()=>{positive(b,'Pipe area');return result(a/b,'m/s')},()=>result(1000*9.80665*a,'Pa'),()=>{positive(b,'Flow rate');return result(a/b,'minutes')},()=>result(a*b,'cost'),()=>{if(c<=0||c>100)throw Error('Efficiency must be greater than 0 and at most 100 percent.');return result(1000*9.80665*(a/1000)*b/(c/100),'W')},()=>{positive(b,'Duration');return result(a/b,'mm/hour')},()=>result(a*2.497+b*4.118,'mg/L as CaCO3'),()=>{positive(b,'Water volume');return result(a*1000/b,'mg/L')}][i]();
case 34:return [()=>{if(b+d===0)throw Error('Total grade weight must not be zero.');return result((a*b+c*d)/(b+d),'%')},()=>{positive(b,'Total credits');return result(a/b,'GPA')},()=>{positive(b,'Total marks');return result(a/b*100,'%')},()=>{if(d<=0)throw Error('Final exam weight must be greater than zero.');return result((c-a*b/100)/(d/100),'% required')},()=>{positive(b,'Total class days');return result(a/b*100,'%')},()=>result(a*b,'hours/week'),()=>{positive(b,'Reading time');return result(a/b,'words/min')},()=>{positive(b,'Number of subjects');return result(a/b,'average marks')},()=>result(a-b,'percentage points'),()=>result(a*b*c,'hours/month')][i]();
case 35:return [()=>{positive(b,'Work hours');return result(a/b,'units/hour')},()=>{positive(b,'Team productivity');return result(a/b,'hours')},()=>{positive(b,'Available hours');return result(a/b*100,'% utilization')},()=>result(a-b,'days variance'),()=>result(a-b,'cost variance'),()=>{positive(b,'Planned value');return result(a/b,'SPI')},()=>{positive(b,'Actual cost');return result(a/b,'CPI')},()=>{if(b<=c)throw Error('Selling price must exceed variable cost per unit.');return result(a/(b-c),'units')},()=>{positive(b,'Number of workers');return result(a/b,'units/worker')},()=>{positive(b,'Total orders');return result(a/b*100,'% service level')}][i]();
case 36:return [()=>{positive(b,'Store visitors');return result(a/b*100,'%')},()=>{positive(b,'Number of orders');return result(a/b,'currency/order')},()=>{positive(b,'Unique visitors');return result(a/b,'currency/visitor')},()=>{if(a===0)throw Error('Revenue must not be zero.');return result((a-b)/a*100,'%')},()=>{if(b<0||b>100)throw Error('Discount must be from 0 to 100 percent.');return result(a*(1-b/100),'price')},()=>result(a*(1+b/100),'price'),()=>result(a*(1+b/100),'price including tax'),()=>result(a-b,'shipping profit'),()=>{positive(b,'Units available');return result(a/b*100,'% sell-through')},()=>{positive(b,'Total orders');return result(a/b*100,'% returns')}][i]();
case 37:return [()=>{positive(b,'Gross income');return result(a/b*100,'% savings')},()=>{positive(b,'Gross income');return result(a/b*100,'% expenses')},()=>{positive(b,'Gross monthly income');return result(a/b*100,'% DTI')},()=>{positive(b,'Monthly essential expenses');return result(a/b,'months')},()=>{positive(b,'Days in budget period');return result(a/b,'per day')},()=>result(a-b,'net worth'),()=>result(a-b,'monthly cash flow'),()=>{positive(b,'Months to save');return result(a/b,'per month')},()=>result(a-b,'over/under budget'),()=>{if(!Number.isInteger(b)||b<=0)throw Error('Number of people must be a positive integer.');return result(a/b,'per person')}][i]();
case 38:return [()=>{positive(b,'Original servings');return result(a/b,'scale factor')},()=>{positive(b,'Number of servings');return result(a/b,'kcal/serving')},()=>result(a*b,'ingredient cost'),()=>{positive(b,'Flour weight');return result(a/b*100,'% hydration')},()=>result(a*4+b*4+c*9,'kcal'),()=>{positive(b,'Total food prepared');return result(a/b*100,'% waste')},()=>{positive(b,'Weight');return result(a/b*100,'price/100g')},()=>result((a-32)*5/9,'°C'),()=>{positive(b,'Flour weight');return result(a/b*100,'% baker percentage')},()=>{positive(b,'Raw weight');return result(a/b*100,'% cooking yield')}][i]();
case 39:return [()=>result(a*b,'V'),()=>{positive(b,'Resistance');return result(a/b,'A')},()=>{positive(b,'Current');return result(a/b,'ohms')},()=>result(a*b,'W'),()=>result(a+b,'ohms'),()=>{if(a<=0||b<=0)throw Error('Both resistances must be greater than zero.');return result(1/(1/a+1/b),'ohms')},()=>result(a*b,'coulombs'),()=>result(.5*a*b*b,'joules'),()=>result(a*b,'seconds'),()=>result(a*b,'Wh')][i]();

case 40:return [()=>result(a*b*c,'m3'),()=>result(a*b,'m3'),()=>{positive(b,'Bag yield');return result(Math.ceil(a*1000/b),'bags')},()=>result(a*a/162*b,'kg'),()=>{positive(b,'Run');return result(a/b*100,'%')},()=>{positive(b,'Run');return result(Math.atan(a/b)*180/Math.PI,'degrees')},()=>result(a*b*c,'m3'),()=>result(a*b*c,'tonnes'),()=>{positive(d,'Second moment of area');positive(c,'Young modulus');return result(a*b*b*b/(3*c*d),'mm')},()=>result(.5*a*b*c*c,'kN/m')][i]();
case 41:return [()=>{positive(b,'Average headcount');return result(a/b*100,'%')},()=>{positive(b,'Starting headcount');return result(a/b*100,'%')},()=>{positive(b,'Scheduled work days');return result(a/b*100,'%')},()=>{positive(b,'Standard full-time hours');return result(a/b,'FTE')},()=>{positive(c,'Overtime multiplier');return result(a*b*c,'pay')},()=>{positive(b,'Number of hires');return result(a/b,'cost/hire')},()=>{positive(b,'Offers made');return result(a/b*100,'%')},()=>{positive(b,'Average employee count');return result(a/b,'revenue/employee')},()=>{positive(b,'Total revenue');return result(a/b*100,'%')},()=>{if(a<=0)throw Error('Starting headcount must be greater than zero.');return result((b-a)/a*100,'% growth')}][i]();
case 42:return [()=>{positive(b,'Fuel used');return result(a/b,'km/L')},()=>{positive(b,'Distance');return result(a/b*100,'L/100km')},()=>{positive(b,'Fuel economy');return result(a/b*c,'fuel cost')},()=>{positive(b,'Average speed');return result(a/b,'hours')},()=>{positive(b,'Travel time');return result(a/b,'km/h')},()=>result(a*b,'km'),()=>{positive(b,'Available seats');return result(a/b*100,'% load')},()=>{positive(b,'Available hours');return result(a/b*100,'% utilization')},()=>{if(b<=0||b>1)throw Error('Friction coefficient must be greater than 0 and at most 1.');return result(a*a/(2*b*9.80665),'m')},()=>result(a*b,'kg CO2')][i]();
case 43:return [()=>{if(a<0||a>1)throw Error('Claim probability must be between 0 and 1.');return result(a*b,'expected cost')},()=>{positive(b,'Premiums earned');return result(a/b*100,'% loss ratio')},()=>{positive(b,'Premiums earned');return result(a/b*100,'% expense ratio')},()=>result(a+b,'% combined ratio'),()=>result(Math.max(0,a-b),'claim after deductible'),()=>{if(b<0||b>100)throw Error('Coinsurance rate must be from 0 to 100 percent.');return result(a*b/100,'coinsurance payment')},()=>result(Math.max(0,a-b-c),'insurer payout'),()=>{positive(b,'Policy years');return result(a/b,'claims/policy-year')},()=>{positive(b,'Number of claims');return result(a/b,'average claim')},()=>{positive(b,'Coverage amount');return result(a/b,'premium/coverage unit')}][i]();
case 44:return [()=>result(a*b,'m3 soil'),()=>result(a*b,'m3 mulch'),()=>result(a*b,'g seed'),()=>result(a*b,'m2'),()=>{positive(b,'Plant spacing');return result(Math.floor(a/(b*b)),'plants (area-grid estimate)')},()=>result(a*b,'kg fertilizer'),()=>result(a+b,'L blend'),()=>{positive(b,'Flow rate');return result(a/b,'minutes')},()=>result(2*(a+b),'m perimeter'),()=>{positive(b,'Paver area');return result(Math.ceil(a/b),'pavers')}][i]();
case 45:return [()=>{positive(b,'Bandwidth');return result(a*8/b,'seconds')},()=>{positive(b,'Compressed file size');return result(a/b,'compression ratio')},()=>result(a*Math.pow(1+b/100,c),'GB'),()=>result(a*b,'cost/month'),()=>{if(a<=0||b<0||b>a)throw Error('Downtime must be between zero and total service hours.');return result((a-b)/a*100,'% uptime')},()=>{if(b<0||b>100)throw Error('Uptime must be from 0 to 100 percent.');return result(a*(1-b/100),'hours downtime')},()=>{if(a+b<=0)throw Error('Cache hits plus misses must be greater than zero.');return result(a/(a+b)*100,'% hit rate')},()=>{positive(b,'Total requests');return result(a/b*100,'% errors')},()=>{positive(b,'Time');return result(a/b,'requests/second')},()=>result(a*b*c/100,'Mbps')][i]();
case 46:return [()=>{positive(b,'Ad impressions');return result(a/b*100,'% CTR')},()=>{positive(b,'Number of clicks');return result(a/b,'cost/click')},()=>{positive(b,'Ad impressions');return result(a/b*1000,'cost/1000 impressions')},()=>{positive(b,'Conversions');return result(a/b,'cost/acquisition')},()=>{positive(b,'Advertising spend');return result(a/b,'ROAS')},()=>{positive(b,'Total sessions');return result(a/b*100,'% bounce')},()=>{positive(b,'Total sessions');return result(a/b*100,'% conversion')},()=>{positive(b,'Emails delivered');return result(a/b*100,'% open')},()=>{positive(b,'Emails delivered');return result(a/b*100,'% click')},()=>{positive(b,'Ad impressions');return result(a/b*1000,'revenue/1000 impressions')}][i]();
case 47:return [()=>{positive(b,'Guest count');return result(a/b,'cost/guest')},()=>result(a*b,'servings'),()=>{if(!Number.isInteger(b)||b<=0)throw Error('Seats per table must be a positive integer.');return result(Math.ceil(a/b),'tables')},()=>{positive(b,'Venue capacity');return result(a/b*100,'% utilization')},()=>result(a*b,'gross ticket revenue'),()=>result(a*b,'net ticket revenue'),()=>result(a-b,'event profit'),()=>{if(b===0)throw Error('Event revenue must not be zero.');return result(a/b*100,'% margin')},()=>{positive(b,'Volunteers');return result(a/b,'guests/volunteer')},()=>{positive(b,'Invitations sent');return result(a/b*100,'% registration')}][i]();
case 48:return [()=>{positive(b,'Material volume');return result(a/b,'kg/m3')},()=>{positive(b,'Material density');return result(a/b,'m3')},()=>result(a*b,'kg'),()=>result(a*b*c,'kg'),()=>result(Math.PI*a*a*b,'m3'),()=>{if(b<=0||b>=a)throw Error('Inner diameter must be positive and smaller than outer diameter.');return result(Math.PI*(a*a-b*b)/4*c,'m3')},()=>result(a*b*c,'m expansion'),()=>result(a-b,'kg waste'),()=>{positive(b,'Input material');return result(a/b*100,'% yield')},()=>result(a*b,'material cost')][i]();
case 49:return [()=>{positive(a,'Revenue');return result((a-b)/a*100,'% gross margin')},()=>{if(a<=0)throw Error('Selling price must be greater than zero.');return result((a-b)/a*100,'% contribution margin')},()=>{positive(b,'Revenue');return result(a/b*100,'% operating margin')},()=>{if(b<=0||b>1)throw Error('Contribution margin ratio must be greater than 0 and at most 1.');return result(a/b,'break-even revenue')},()=>result(a*(1+b/100),'price after markup'),()=>result(a*b/100,'discount amount'),()=>{if(a===0)throw Error('Previous sales must not be zero.');return result((b-a)/a*100,'% sales growth')},()=>{positive(b,'New customers acquired');return result(a/b,'acquisition cost')},()=>{if(b<0||b>100)throw Error('Gross margin must be from 0 to 100 percent.');return result(a*b/100*c,'customer lifetime value')},()=>{if(a<0||b<=0||a>b)throw Error('Customers lost must be between zero and starting customers.');return result(a/b*100,'% churn')}][i]();
case 50:return [
()=>{positive(b,'Patients seen');return result(a/b,'minutes/patient')},
()=>{positive(b,'Staffed beds');if(a<0||a>b)throw Error('Occupied beds must be between zero and staffed beds.');return result(a/b*100,'% occupancy')},
()=>{positive(b,'Scheduled appointments');if(a<0||a>b)throw Error('Missed appointments must be between zero and scheduled appointments.');return result(a/b*100,'% no-show')},
()=>{positive(b,'Available appointment slots');if(a<0||a>b)throw Error('Completed appointments must be between zero and available slots.');return result(a/b*100,'% utilization')},
()=>{positive(b,'Discharges');return result(a/b,'days/discharge')},
()=>{positive(b,'Patients count');return result(a/b,'staff/patient')},
()=>{positive(b,'Average daily use');return result(a/b,'days of stock')},
()=>{positive(b,'Completed visits');return result(a/b,'revenue/visit')},
()=>{positive(b,'Discharges');if(a<0||a>b)throw Error('Readmissions must be between zero and discharges.');return result(a/b*100,'% readmission')},
()=>{positive(b,'Available equipment hours');if(a<0||a>b)throw Error('Operating hours must be between zero and available hours.');return result(a/b*100,'% utilization')}
][i]();
default:throw Error('Unknown calculator.');}}
function fact(n){if(!Number.isInteger(n)||n<0||n>170)throw Error('Enter an integer from 0 to 170.');let x=1;for(let i=2;i<=n;i++)x*=i;return x}
function digital(x,y,base,op='+'){const patterns={2:/^[01]+$/,8:/^[0-7]+$/,16:/^[0-9a-f]+$/i};const parse=s=>{const t=String(s||'').trim();if(!patterns[base]?.test(t))throw Error('Enter a valid non-negative base-'+base+' integer.');return BigInt((base===16?'0x':base===8?'0o':'0b')+t)};const a=parse(x),b=parse(y);let value;if(op==='+')value=a+b;else if(op==='-')value=a-b;else if(op==='*')value=a*b;else if(op==='/'){if(b===0n)throw Error('Cannot divide by zero.');value=a/b}else throw Error('Choose +, -, *, or /. Integer division discards the remainder.');return {value:value.toString(base).toUpperCase(),unit:`base ${base} result`}}
function subnet(ip,prefix){const parts=String(ip).split('.').map(Number);if(parts.length!==4||parts.some(x=>!Number.isInteger(x)||x<0||x>255))throw Error('Enter a valid IPv4 address.');const maskText=String(prefix).trim().replace('/','');let bits;if(maskText.includes('.')){const m=maskText.split('.').map(Number);if(m.length!==4||m.some(x=>!Number.isInteger(x)||x<0||x>255))throw Error('Enter a valid subnet mask or prefix 0–32.');bits=m.map(x=>x.toString(2).padStart(8,'0')).join('');if(!/^1*0*$/.test(bits))throw Error('Subnet mask bits must be contiguous.')}else{const p=Number(maskText);if(!Number.isInteger(p)||p<0||p>32)throw Error('Enter a valid subnet mask or prefix 0–32.');bits='1'.repeat(p)+'0'.repeat(32-p)}const p=(bits.match(/1/g)||[]).length;const value=parts.reduce((s,x)=>(s*256+x)>>>0,0)>>>0,mask=p===0?0:(0xffffffff<<(32-p))>>>0,network=(value&mask)>>>0;return {value:`${[network>>>24,(network>>>16)&255,(network>>>8)&255,network&255].join('.')} /${p}`,unit:'network address'}}
fieldDefs.push(
['Total patient wait time (minutes)','Patients seen'],
['Occupied beds','Staffed beds'],
['Missed appointments','Scheduled appointments'],
['Completed appointments','Available appointment slots'],
['Total inpatient days','Discharges'],
['Clinical staff count','Patients count'],
['Units on hand','Average units used per day'],
['Clinic revenue','Completed visits'],
['Readmissions','Discharges'],
['Equipment operating hours','Available equipment hours']
);
function showError(el,msg){el.textContent=msg;el.hidden=false}
function safeStore(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch(_){}}
function readStore(key){try{return JSON.parse(localStorage.getItem(key)||'[]')}catch(_){return []}}
const makeLink=x=>`calculator.html?calc=${encodeURIComponent(x.slug)}`;
function card(x){const a=document.createElement('a');a.className='tool-card';a.href=makeLink(x);const badge=document.createElement('span');badge.className='tool-icon';badge.textContent=String(x.id).padStart(3,'0');const title=document.createElement('strong');title.textContent=x.title;const cat=document.createElement('small');cat.textContent=x.category;a.append(badge,title,cat);return a}
function initHome(){const popular=document.querySelector('#popularCalculators');if(popular)calculators.slice(0,8).forEach(x=>popular.append(card(x)));const catGrid=document.querySelector('#categoryGrid');if(catGrid)categories.forEach(c=>{const a=document.createElement('a');a.className='category-card';a.href=`categories.html#${c.slug}`;a.innerHTML='';const b=document.createElement('strong');b.textContent=c.name;const p=document.createElement('span');p.textContent='10 calculators →';a.append(b,p);catGrid.append(a)});const recent=document.querySelector('#recentCalculators');if(recent){const ids=readStore('ch-recent');const list=ids.map(id=>calculators.find(x=>x.id===id)).filter(Boolean);if(list.length){recent.textContent='';list.slice(0,6).forEach(x=>recent.append(card(x)))}}}
function initDirectory(){const grid=document.querySelector('#directoryGrid'),filter=document.querySelector('#categoryFilter'),search=document.querySelector('#directorySearch');if(!grid)return;categories.forEach(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.name;filter.append(o)});const render=()=>{grid.textContent='';const q=(search.value||'').toLowerCase();const found=calculators.filter(x=>(!filter.value||x.categoryId===filter.value)&&(`${x.title} ${x.category} ${x.keywords}`).toLowerCase().includes(q));found.forEach(x=>grid.append(card(x)));if(!found.length){const p=document.createElement('p');p.textContent='No calculators match your search.';grid.append(p)}};search.addEventListener('input',render);filter.addEventListener('change',render);render()}
function initCategories(){const host=document.querySelector('#categoryDirectory');if(!host)return;categories.forEach(c=>{const section=document.createElement('section');section.className='category-section';section.id=c.slug;const h=document.createElement('h2');h.textContent=c.name;const p=document.createElement('p');p.textContent=c.description;const row=document.createElement('div');row.className='directory-grid';calculators.filter(x=>x.categoryId===c.id).forEach(x=>row.append(card(x)));section.append(h,p,row);host.append(section)})}
function initSearch(){const inp=document.querySelector('#globalSearch'),out=document.querySelector('#searchResults');if(!inp||!out)return;let active=0,items=[];function render(){const q=inp.value.trim().toLowerCase();out.textContent='';if(!q){out.hidden=true;return}items=calculators.filter(x=>(x.title+' '+x.category+' '+x.keywords).toLowerCase().includes(q)).slice(0,8);out.hidden=false;active=0;if(!items.length){const p=document.createElement('p');p.textContent='No calculators found';out.append(p);return}items.forEach((x,i)=>{const a=card(x);a.setAttribute('role','option');a.id=`search-${i}`;out.append(a)});out.setAttribute('aria-activedescendant',`search-${active}`)}inp.addEventListener('input',render);inp.addEventListener('keydown',e=>{if(e.key==='/'){e.preventDefault();inp.focus()}if(e.key==='Escape'){inp.value='';render()}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();active=(active+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;out.setAttribute('aria-activedescendant',`search-${active}`)}if(e.key==='Enter'&&items[active])location.href=makeLink(items[active])});document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();inp.focus()}})}
function initCalc(){const main=document.querySelector('#calculatorMain');if(!main)return;const slug=new URLSearchParams(location.search).get('calc');const x=calculators.find(q=>q.slug===slug);if(!x){main.textContent='Calculator not found. Browse all calculators.';return}const fields=fieldDefs[x.categoryIndex][x.itemIndex];document.title=`${x.title} | Calculator Hub`;let meta=document.querySelector('meta[name="description"]');if(!meta){meta=document.createElement('meta');meta.name='description';document.head.append(meta)}meta.content=`${x.title}: calculate instantly in your browser with clear input units and assumptions.`;let canonical=document.querySelector('link[rel="canonical"]');if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical)}canonical.href=location.origin+location.pathname+location.search;const section=document.createElement('section');section.className='calculator-page';const crumb=document.createElement('p');crumb.className='breadcrumbs';crumb.textContent=`Home / ${x.category} / ${x.title}`;const h=document.createElement('h1');h.textContent=x.title;const desc=document.createElement('p');desc.textContent=x.description;const form=document.createElement('form');form.noValidate=true;form.className='calculator-form';const inputs=[];fields.forEach((label,index)=>{const wrap=document.createElement('label');wrap.textContent=label;const input=document.createElement('input');input.name=`v${index}`;input.type='text';input.inputMode='decimal';input.required=true;input.autocomplete='off';input.setAttribute('aria-label',label);wrap.append(input);form.append(wrap);inputs.push(input)});const actions=document.createElement('div');actions.className='button-row';const run=document.createElement('button');run.type='submit';run.textContent='Calculate';const reset=document.createElement('button');reset.type='reset';reset.className='secondary';reset.textContent='Reset';const copy=document.createElement('button');copy.type='button';copy.className='secondary';copy.textContent='Copy result';actions.append(run,reset,copy);form.append(actions);const err=document.createElement('p');err.className='error-message';err.setAttribute('role','alert');err.hidden=true;const output=document.createElement('output');output.className='result-box';output.setAttribute('aria-live','polite');output.textContent='Enter values and calculate.';const formula=document.createElement('section');formula.className='explanation';const fh=document.createElement('h2');fh.textContent='Calculation method';const fp=document.createElement('p');fp.textContent=`${x.formula} Inputs: ${fields.join(', ')}. Results are estimates where assumptions or unit systems vary; check the units and your source values.`;const related=document.createElement('section');const rh=document.createElement('h2');rh.textContent='Related calculators';related.append(rh);const relgrid=document.createElement('div');relgrid.className='directory-grid';calculators.filter(q=>q.categoryId===x.categoryId&&q.id!==x.id).slice(0,4).forEach(q=>relgrid.append(card(q)));related.append(relgrid);formula.append(fh,fp);section.append(crumb,h,desc,form,err,output,formula,related);main.textContent='';main.append(section);form.addEventListener('submit',e=>{e.preventDefault();err.hidden=true;try{const vals={a:0,b:0,c:0,d:0,aRaw:inputs[0].value,bRaw:inputs[1]?.value,cRaw:inputs[2]?.value,dRaw:inputs[3]?.value};const rawFieldsById = {8:[0],51:[0,1],52:[0,1],53:[0,1],56:[0,1],57:[0],58:[0,1],61:[1,2],62:[1,2],63:[1,2],64:[1,2],65:[1,2],66:[1,2],67:[1,2],68:[1,2],69:[1,2],70:[1,2],81:[0,1],91:[0],92:[0],93:[0],94:[0],95:[0],100:[0],129:[0],130:[0],131:[0,1,2],132:[0,1,2],133:[0,1,2],134:[0],135:[0,1],136:[0,1],139:[1],158:[1],162:[1,2],165:[1,2],169:[1,2],186:[0,1],187:[0],188:[0],196:[1]};const rawFields = new Set(rawFieldsById[x.id] || []);inputs.forEach((el,i)=>{const key=['a','b','c','d'][i];if(!el.value.trim())throw Error(fields[i]+' is required.');if(rawFields.has(i))return;const z=Number(el.value);if(!Number.isFinite(z))throw Error(`${fields[i]} must be a valid number.`);vals[key]=z});const r=calc(x.id,vals);if(typeof r.value==='number'&&!Number.isFinite(r.value))throw Error('The result is not finite. Check the inputs and calculation range.');output.textContent=`Result: ${r.value} ${r.unit}`;safeStore('ch-recent',[x.id,...readStore('ch-recent').filter(q=>q!==x.id)].slice(0,12));}catch(e){showError(err,e.message||'Unable to calculate. Check your inputs.')}});form.addEventListener('reset',()=>{err.hidden=true;output.textContent='Enter values and calculate.'});copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(output.textContent);copy.textContent='Copied!';setTimeout(()=>copy.textContent='Copy result',1400)}catch(_){showError(err,'Clipboard access is unavailable in this browser.')}})}
function theme(){const btn=document.querySelector('#themeToggle');let dark=false;try{dark=localStorage.getItem('ch-theme')==='dark'}catch(_){}document.documentElement.dataset.theme=dark?'dark':'light';if(btn)btn.addEventListener('click',()=>{dark=!dark;document.documentElement.dataset.theme=dark?'dark':'light';safeStore('ch-theme',dark?'dark':'light')})}
function init(){initHome();initDirectory();initCategories();initSearch();initCalc();theme();const clear=document.querySelector('#clearHistory');if(clear){clear.addEventListener('click',()=>{safeStore('ch-recent',[]);const r=document.querySelector('#recentCalculators');if(r)r.textContent='History cleared.'})}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
