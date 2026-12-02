
// ==========================================
//  IT SUPPORT ASSISTANT
// JavaScript Application
// ==========================================

// 1. SELECT HTML ELEMENTS

const issueInput = document.getElementById("issueInput");
const diagnoseButton = document.getElementById("diagnoseButton");
const solutionBox = document.getElementById("solutionBox");

const userName = document.getElementById("userName");
const ticketIssue = document.getElementById("ticketIssue");
const priority = document.getElementById("priority");
const createTicketButton = document.getElementById("createTicketButton");

const ticketList = document.getElementById("ticketList");
const statusFilter = document.getElementById("statusFilter");
const priorityFilter = document.getElementById("priorityFilter");
const exportTicketsButton =
    document.getElementById("exportTicketsButton");

const totalTickets = document.getElementById("totalTickets");
const openTickets = document.getElementById("openTickets");
const resolvedTickets = document.getElementById("resolvedTickets");


// 2. TROUBLESHOOTING KNOWLEDGE BASE

const solutions = [
    {
        keywords: ["internet", "wifi", "wi-fi", "connection", "network"],
        title: "Network Connectivity Problem",
        steps: [
            "Check whether your Wi-Fi is switched on.",
            "Restart your router and wait for it to reconnect.",
            "Check whether other devices can access the internet.",
            "Reconnect your device to the Wi-Fi network.",
            "If the problem continues, contact your network administrator."
        ]
    },

    {
        keywords: ["slow", "lag", "hang", "freezing", "performance"],
        title: "Slow Computer Performance",
        steps: [
            "Close applications you are not using.",
            "Check available storage space.",
            "Restart your computer.",
            "Check Task Manager for applications using excessive resources.",
            "Run a trusted antivirus scan if you suspect malware."
        ]
    },

    {
        keywords: ["password", "login", "account", "locked"],
        title: "Account Access Problem",
        steps: [
            "Check that your username is correct.",
            "Verify that Caps Lock is not enabled.",
            "Use the official password recovery process.",
            "Contact your system administrator if your account is locked.",
            "Never share your password or verification codes."
        ]
    },

    {
        keywords: ["printer", "printing", "print"],
        title: "Printer Connectivity Problem",
        steps: [
            "Check whether the printer is powered on.",
            "Verify the cable or Wi-Fi connection.",
            "Check whether paper is loaded correctly.",
            "Check for error messages on the printer.",
            "Restart the printer and try printing again."
        ]
    },

    {
        keywords: ["virus", "malware", "security", "suspicious"],
        title: "Possible Security Problem",
        steps: [
            "Do not open suspicious links or attachments.",
            "Disconnect from the network if you suspect an active compromise and follow your organisation's security procedure.",
            "Run an approved antivirus or endpoint security scan.",
            "Do not share confidential information.",
            "Report the incident to your IT or security team immediately."
        ]
    }
];


// 3. FIND A SOLUTION

diagnoseButton.addEventListener("click", function () {

    const problem = issueInput.value.trim().toLowerCase();

    if (problem === "") {
        solutionBox.textContent = "Please describe your technical problem first.";
        return;
    }

    const matchedSolution = solutions.find(solution =>
        solution.keywords.some(keyword => problem.includes(keyword))
    );

    solutionBox.replaceChildren();

    if (matchedSolution) {

        const heading = document.createElement("h3");
        heading.textContent = matchedSolution.title;

        const intro = document.createElement("p");
        intro.textContent = "Recommended troubleshooting steps:";

        const list = document.createElement("ol");

        matchedSolution.steps.forEach(step => {
            const item = document.createElement("li");
            item.textContent = step;
            list.appendChild(item);
        });

        solutionBox.append(heading, intro, list);

    } else {

        solutionBox.textContent =
            "We could not identify this issue automatically. Please create a support ticket so an IT professional can investigate.";
    }

});


// 4. LOAD SAVED TICKETS

let tickets = [];

try {
    tickets = JSON.parse(
        localStorage.getItem("jtpTickets") || "[]"
    );

    if (!Array.isArray(tickets)) {
        tickets = [];
    }
} catch (error) {
    tickets = [];
}


// 5. SAVE TICKETS

function saveTickets() {
    localStorage.setItem("jtpTickets", JSON.stringify(tickets));
}


// 6. UPDATE DASHBOARD

function updateDashboard() {

    totalTickets.textContent = tickets.length;

    openTickets.textContent =
        tickets.filter(ticket => ticket.status === "Open").length;

    resolvedTickets.textContent =
        tickets.filter(ticket => ticket.status === "Resolved").length;

}


// 7. DISPLAY TICKETS


function displayTickets() {

    ticketList.replaceChildren();

    const selectedStatus = statusFilter.value;
    const selectedPriority = priorityFilter.value;

    const filteredTickets = tickets.filter(ticket => {

        const statusMatch =
            selectedStatus === "All" ||
            ticket.status === selectedStatus;

        const priorityMatch =
            selectedPriority === "All" ||
            ticket.priority === selectedPriority;

        return statusMatch && priorityMatch;

    });

    if (filteredTickets.length === 0) {
        ticketList.textContent = "No matching tickets found.";
        updateDashboard();
        return;
    }

    filteredTickets.forEach(ticket => {

        const card = document.createElement("div");
        card.className = "ticket";

        const details = [
            "Ticket ID: " + ticket.id,
            "User: " + ticket.name,
            "Issue: " + ticket.issue,
            "Priority: " + ticket.priority,
            "Status: " + ticket.status,
            "Created: " + ticket.createdAt
        ];

        details.forEach(detail => {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            card.appendChild(paragraph);
        });

        if (ticket.status === "Open") {

            const resolveButton = document.createElement("button");
            resolveButton.textContent = "Mark as Resolved";

            resolveButton.addEventListener("click", function () {

                ticket.status = "Resolved";

                saveTickets();
                displayTickets();

            });

            card.appendChild(resolveButton);
        }

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete Ticket";
        deleteButton.style.marginLeft = "10px";
        deleteButton.style.background = "#dc2626";

        deleteButton.addEventListener("click", function () {

            tickets = tickets.filter(item => item.id !== ticket.id);

            saveTickets();
            displayTickets();

        });

        card.appendChild(deleteButton);

        ticketList.appendChild(card);

    });

    updateDashboard();

}


// Listen for filter changes

statusFilter.addEventListener("change", displayTickets);
priorityFilter.addEventListener("change", displayTickets);



// 8. CREATE A NEW SUPPORT TICKET

createTicketButton.addEventListener("click", function () {

    const name = userName.value.trim();
    const issue = ticketIssue.value.trim();

    if (name === "" || issue === "") {
        alert("Please enter your name and describe your issue.");
        return;
    }

    const newTicket = {
    id: Date.now(),
        name: name,
        issue: issue,
        priority: priority.value,
        status: "Open",
        createdAt: new Date().toLocaleString()
    };

    tickets.push(newTicket);

    saveTickets();
    displayTickets();

    userName.value = "";
    ticketIssue.value = "";

    alert("Your support ticket has been created successfully!");
});


// 9. INITIALIZE APPLICATION

displayTickets();



// ==========================================
// 10. IT KNOWLEDGE BASE
// ==========================================

// Technical information database

const knowledgeBase = [
    {
        title: "IP Address",
        keywords: ["ip", "address", "internet protocol"],
        description: "An IP address is a unique numerical address assigned to a device on a network. It helps devices identify and communicate with each other."
    },

    {
        title: "DNS",
        keywords: ["dns", "domain", "name system"],
        description: "DNS stands for Domain Name System. It translates human-readable website names into IP addresses so browsers can locate websites."
    },

    {
        title: "Firewall",
        keywords: ["firewall", "security", "network protection"],
        description: "A firewall is a network security system that monitors and controls incoming and outgoing network traffic based on security rules."
    },

    {
        title: "Phishing",
        keywords: ["phishing", "fraud", "email scam"],
        description: "Phishing is a cyberattack in which criminals use fake emails, messages or websites to trick people into revealing sensitive information."
    },

    {
        title: "Router",
        keywords: ["router", "wifi", "network device"],
        description: "A router is a networking device that forwards data packets between different networks. Home routers commonly connect devices to the internet."
    },

    {
        title: "Operating System",
        keywords: ["operating system", "os", "windows", "linux"],
        description: "An operating system is system software that manages computer hardware, memory, files and applications. Examples include Windows and Linux."
    },

    {
        title: "RAM",
        keywords: ["ram", "memory", "random access memory"],
        description: "RAM stands for Random Access Memory. It temporarily stores data and instructions that the computer is actively using."
    },

    {
        title: "Malware",
        keywords: ["malware", "virus", "malicious software"],
        description: "Malware is software designed to damage systems, steal information or perform unauthorised activities. Examples include viruses, worms and ransomware."
    },

    {
        title: "VPN",
        keywords: ["vpn", "virtual private network", "privacy"],
        description: "A VPN creates an encrypted connection between a device and a VPN server, helping protect network traffic from certain forms of interception."
    },

    {
        title: "HTTP and HTTPS",
        keywords: ["http", "https", "website", "web protocol"],
        description: "HTTP is a protocol used for communication between browsers and web servers. HTTPS uses encryption through TLS to protect that communication."
    }
];


// Select Knowledge Base HTML elements

const knowledgeSearch =
    document.getElementById("knowledgeSearch");

const searchKnowledgeButton =
    document.getElementById("searchKnowledgeButton");

const knowledgeResults =
    document.getElementById("knowledgeResults");


// Search function

function searchKnowledge() {

    const searchText =
        knowledgeSearch.value.trim().toLowerCase();

    // Clear previous results

    knowledgeResults.replaceChildren();

    if (searchText === "") {
        knowledgeResults.textContent =
            "Please enter a technical term to search.";
        return;
    }

    // Find matching technical information

    const results = knowledgeBase.filter(item => {

        return item.title.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText) ||
            item.keywords.some(keyword =>
                keyword.toLowerCase().includes(searchText)
            );

    });


    // Display search results

    if (results.length === 0) {

        knowledgeResults.textContent =
            "No matching information found. Try another technical term.";

        return;
    }

    results.forEach(item => {

        const card = document.createElement("div");

        card.className = "ticket";

        const heading = document.createElement("h3");
        heading.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        card.append(heading, description);

        knowledgeResults.appendChild(card);

    });

}


// Connect button to search function

searchKnowledgeButton.addEventListener(
    "click",
    searchKnowledge
);


// Allow Enter key to search

knowledgeSearch.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchKnowledge();
    }

});

// ==========================================
// 11. EXPORT SUPPORT TICKETS
// ==========================================

function exportTickets() {

    if (tickets.length === 0) {
        alert("There are no tickets available to export.");
        return;
    }

    const headers = [
        "Ticket ID",
        "User Name",
        "Issue",
        "Priority",
        "Status",
        "Created Date"
    ];

    // Escape CSV values safely
    function escapeCSV(value) {

        let text = String(value ?? "");

        // Prevent spreadsheet formula execution
        if (/^[=+\-@]/.test(text)) {
            text = "'" + text;
        }

        return '"' + text.replace(/"/g, '""') + '"';
    }

    const rows = tickets.map(ticket => [
        ticket.id,
        ticket.name,
        ticket.issue,
        ticket.priority,
        ticket.status,
        ticket.createdAt
    ]);

    const csvContent = [
        headers,
        ...rows
    ]
        .map(row => row.map(escapeCSV).join(","))
        .join("\r\n");

    const blob = new Blob(
        ["\uFEFF" + csvContent],
        { type: "text/csv;charset=utf-8;" }
    );

    const downloadURL = URL.createObjectURL(blob);

    const downloadLink = document.createElement("a");

    downloadLink.href = downloadURL;
    downloadLink.download = "JTP_Support_Tickets.csv";

    document.body.appendChild(downloadLink);
    downloadLink.click();

    downloadLink.remove();

    URL.revokeObjectURL(downloadURL);

    alert("Ticket report downloaded successfully!");
}


// Connect export button

exportTicketsButton.addEventListener(
    "click",
    exportTickets
);
