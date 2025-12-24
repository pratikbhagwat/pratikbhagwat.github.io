export const profile = {
    name: "Pratik Bhagwat",
    title: "Hello, I'm Pratik",
    subtitle: "I've made some projects that you might find interesting",
    image: "/PratikProfile.jpeg",
    location: "Pacific Northwest",
    email: "pratikbhagwat4@gmail.com",
    social: {
        linkedin: "https://www.linkedin.com/in/pratik-bhagwat-5b8b30158/",
        github: "https://github.com/pratikbhagwat",
        resume: "/resumes/generic/pratik_bhagwat.pdf",
    },
};

export const projects = [
    {
        title: "A Product Recommendation System",
        description: "", // Original had no specific description text other than title, but I'll leave empty or infer? The original put title in header.
        image: "/images/ProductRecommendation.jpg",
        link: "https://github.com/pratikbhagwat/ProductRecomendation",
    },
    {
        title: "Stock Price Prediction",
        description: "Predicting NYSE stock prices using Linear Regression.",
        image: "/images/StockGIF.gif",
        link: "https://github.com/pratikbhagwat/StockDataAnalytics/blob/master/Phase3/Code/StockLinearRegression.ipynb",
    },
    {
        title: "A* Visualized",
        description: "Visualization of A* algorithm on a Topographical Map.",
        image: "/images/AstarVisualized-mac.gif",
        link: "https://github.com/pratikbhagwat/AStarAlgorithmVisualised",
    },
    {
        title: "Reliable Data Transfer over RIP v2",
        description: "Implemented RIP v2 Distance Vector Routing Protocol and a Reliable Data Protocol over UDP.",
        image: "/images/ripRouting.gif",
        link: "https://github.com/pratikbhagwat/RipV2RoutingProtocol",
    },
    {
        title: "SQL and NoSQL Database Comparison",
        description: "Compared SQL and NoSQL Databases using MySQL and MongoDB by implementing a TPCC-like benchmark.",
        image: "/images/Database.gif",
        link: "https://github.com/pratikbhagwat/Relational-Database-Implementation",
    },
    {
        title: "Parallel Optimal Binary Search Tree",
        description: "Constructed an Optimal Binary Search Tree parallelly using Shared Memory paradigm.",
        image: "/images/binary-search-tree-sorted-array-animation.gif",
        link: "https://github.com/pratikbhagwat/ParallelOptimalBinarySearchTree",
    },
    {
        title: "Parallel Matrix Multiplication",
        description: "Implemented Cannon's Matrix multiplication for a multi-processor cluster using MPI.",
        image: "/images/MatrixMultiplication.gif",
        link: "https://github.com/pratikbhagwat/Cannons-Matrix-Multiplication-Using-MessagePassing",
    },
];
