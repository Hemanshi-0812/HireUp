require('dotenv').config();
const mongoose = require('mongoose');
const AptitudeTopic = require('../models/AptitudeTopic');
const CodingTopic = require('../models/CodingTopic');

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/hireup');

const aptitudeTopics = [
    { name: 'Numbers', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/maths/numbers/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/numbers-gq/', orderIndex: 1 },
    { name: 'Percentage', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/aptitude/percentage-aptitude-questions/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/percentages-gq/', orderIndex: 2 },
    { name: 'Profit and Loss', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/aptitude/profit-and-loss-questions-aptitude/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/profit-and-loss-gq/', orderIndex: 3 },
    { name: 'Average', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/aptitude/average/', practiceUrl: null, orderIndex: 4 },
    { name: 'Ratio and Proportion', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/aptitude/ratio-and-proportion-aptitude-questions/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/ratio-and-proportion-gq/', orderIndex: 5 },
    { name: 'Mixture and Alligation', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/aptitude/alligation-or-mixture-aptitude-questions/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/mixtures-and-alligation-gq/', orderIndex: 6 },
    { name: 'Time and Work', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/ssc-banking/time-and-work/', practiceUrl: 'https://www.geeksforgeeks.org/aptitude/quantitative-aptitude-time-work-and-distance/', orderIndex: 7 },
    { name: 'Time, Speed and Distance', difficulty: 'Medium-Hard', learnUrl: 'https://www.geeksforgeeks.org/aptitude/speed-time-distance-aptitude-questions-and-answers/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/time-speed-distance-gq/', orderIndex: 8 },
    { name: 'Pipes and Cisterns', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/aptitude/pipes-and-cisterns-aptitude-questions-and-answers/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/pipes-and-cisterns-gq/', orderIndex: 9 },
    { name: 'Algebra', difficulty: 'Medium-Hard', learnUrl: 'https://www.geeksforgeeks.org/maths/algebra-practice-questions-easy/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/algebra-gq/', orderIndex: 10 },
    { name: 'Trigonometry, Height and Distance', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/aptitude/height-and-distance-questions-aptitude/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/trigonometry-height-and-distances-gq/', orderIndex: 11 },
    { name: 'Geometry', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/python/geometry-and-co-ordinates/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/geometry-1/', orderIndex: 12 },
    { name: 'Probability', difficulty: 'Difficult-Hard', learnUrl: 'https://www.geeksforgeeks.org/aptitude/probability-questions/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/probability-3-gq/', orderIndex: 13 },
    { name: 'Permutation and Combination', difficulty: 'Medium-Hard', learnUrl: 'https://www.geeksforgeeks.org/aptitude/permutation-and-combination-questions/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/permutation-and-combination-gq/', orderIndex: 14 },
    { name: 'Problems on Ages', difficulty: 'Easy-Medium', learnUrl: 'https://www.geeksforgeeks.org/aptitude/problems-on-ages-aptitude/', practiceUrl: 'https://www.geeksforgeeks.org/quizzes/age-gq/', orderIndex: 15 },
    { name: 'Logical Reasoning Hub', difficulty: 'Medium', learnUrl: 'https://www.geeksforgeeks.org/aptitude/logical-reasoning/', practiceUrl: null, orderIndex: 16 },
    { name: 'Verbal Ability Hub', difficulty: 'Medium', learnUrl: 'https://www.geeksforgeeks.org/aptitude/verbal-ability/', practiceUrl: null, orderIndex: 17 },
    { name: 'Top 100 Puzzles', difficulty: 'Hard', learnUrl: 'https://www.geeksforgeeks.org/aptitude/top-100-puzzles-asked-in-interviews/', practiceUrl: null, orderIndex: 18 },
];

// Pre-compiled dataset for Top Interview 150 (Subset sufficient for standard tracks)
const rawCodingTopics = [
    { category: 'Array / String', problems: [
        { name: 'Merge Sorted Array', slug: 'merge-sorted-array', difficulty: 'Easy' },
        { name: 'Remove Element', slug: 'remove-element', difficulty: 'Easy' },
        { name: 'Remove Duplicates from Sorted Array', slug: 'remove-duplicates-from-sorted-array', difficulty: 'Easy' },
        { name: 'Remove Duplicates from Sorted Array II', slug: 'remove-duplicates-from-sorted-array-ii', difficulty: 'Medium' },
        { name: 'Majority Element', slug: 'majority-element', difficulty: 'Easy' },
        { name: 'Rotate Array', slug: 'rotate-array', difficulty: 'Medium' },
        { name: 'Best Time to Buy and Sell Stock', slug: 'best-time-to-buy-and-sell-stock', difficulty: 'Easy' },
        { name: 'Best Time to Buy and Sell Stock II', slug: 'best-time-to-buy-and-sell-stock-ii', difficulty: 'Medium' },
        { name: 'Jump Game', slug: 'jump-game', difficulty: 'Medium' },
        { name: 'Jump Game II', slug: 'jump-game-ii', difficulty: 'Medium' },
        { name: 'H-Index', slug: 'h-index', difficulty: 'Medium' },
        { name: 'Insert Delete GetRandom O(1)', slug: 'insert-delete-getrandom-o1', difficulty: 'Medium' },
        { name: 'Product of Array Except Self', slug: 'product-of-array-except-self', difficulty: 'Medium' },
        { name: 'Gas Station', slug: 'gas-station', difficulty: 'Medium' },
        { name: 'Candy', slug: 'candy', difficulty: 'Hard' },
        { name: 'Trapping Rain Water', slug: 'trapping-rain-water', difficulty: 'Hard' },
        { name: 'Roman to Integer', slug: 'roman-to-integer', difficulty: 'Easy' },
        { name: 'Integer to Roman', slug: 'integer-to-roman', difficulty: 'Medium' },
        { name: 'Length of Last Word', slug: 'length-of-last-word', difficulty: 'Easy' },
        { name: 'Longest Common Prefix', slug: 'longest-common-prefix', difficulty: 'Easy' },
        { name: 'Reverse Words in a String', slug: 'reverse-words-in-a-string', difficulty: 'Medium' },
        { name: 'Zigzag Conversion', slug: 'zigzag-conversion', difficulty: 'Medium' },
        { name: 'Find the Index of the First Occurrence in a String', slug: 'find-the-index-of-the-first-occurrence-in-a-string', difficulty: 'Easy' },
        { name: 'Text Justification', slug: 'text-justification', difficulty: 'Hard' }
    ]},
    { category: 'Two Pointers', problems: [
        { name: 'Valid Palindrome', slug: 'valid-palindrome', difficulty: 'Easy' },
        { name: 'Is Subsequence', slug: 'is-subsequence', difficulty: 'Easy' },
        { name: 'Two Sum II - Input Array Is Sorted', slug: 'two-sum-ii-input-array-is-sorted', difficulty: 'Medium' },
        { name: 'Container With Most Water', slug: 'container-with-most-water', difficulty: 'Medium' },
        { name: '3Sum', slug: '3sum', difficulty: 'Medium' }
    ]},
    { category: 'Sliding Window', problems: [
        { name: 'Minimum Size Subarray Sum', slug: 'minimum-size-subarray-sum', difficulty: 'Medium' },
        { name: 'Longest Substring Without Repeating Characters', slug: 'longest-substring-without-repeating-characters', difficulty: 'Medium' },
        { name: 'Substring with Concatenation of All Words', slug: 'substring-with-concatenation-of-all-words', difficulty: 'Hard' },
        { name: 'Minimum Window Substring', slug: 'minimum-window-substring', difficulty: 'Hard' }
    ]},
    { category: 'Matrix', problems: [
        { name: 'Valid Sudoku', slug: 'valid-sudoku', difficulty: 'Medium' },
        { name: 'Spiral Matrix', slug: 'spiral-matrix', difficulty: 'Medium' },
        { name: 'Rotate Image', slug: 'rotate-image', difficulty: 'Medium' },
        { name: 'Set Matrix Zeroes', slug: 'set-matrix-zeroes', difficulty: 'Medium' },
        { name: 'Game of Life', slug: 'game-of-life', difficulty: 'Medium' }
    ]},
    { category: 'Hashmap', problems: [
        { name: 'Ransom Note', slug: 'ransom-note', difficulty: 'Easy' },
        { name: 'Isomorphic Strings', slug: 'isomorphic-strings', difficulty: 'Easy' },
        { name: 'Word Pattern', slug: 'word-pattern', difficulty: 'Easy' },
        { name: 'Valid Anagram', slug: 'valid-anagram', difficulty: 'Easy' },
        { name: 'Group Anagrams', slug: 'group-anagrams', difficulty: 'Medium' },
        { name: 'Two Sum', slug: 'two-sum', difficulty: 'Easy' },
        { name: 'Happy Number', slug: 'happy-number', difficulty: 'Easy' },
        { name: 'Contains Duplicate II', slug: 'contains-duplicate-ii', difficulty: 'Easy' },
        { name: 'Longest Consecutive Sequence', slug: 'longest-consecutive-sequence', difficulty: 'Medium' }
    ]},
    { category: 'Intervals', problems: [
        { name: 'Summary Ranges', slug: 'summary-ranges', difficulty: 'Easy' },
        { name: 'Merge Intervals', slug: 'merge-intervals', difficulty: 'Medium' },
        { name: 'Insert Interval', slug: 'insert-interval', difficulty: 'Medium' },
        { name: 'Minimum Number of Arrows to Burst Balloons', slug: 'minimum-number-of-arrows-to-burst-balloons', difficulty: 'Medium' }
    ]},
    { category: 'Stack', problems: [
        { name: 'Valid Parentheses', slug: 'valid-parentheses', difficulty: 'Easy' },
        { name: 'Simplify Path', slug: 'simplify-path', difficulty: 'Medium' },
        { name: 'Min Stack', slug: 'min-stack', difficulty: 'Medium' },
        { name: 'Evaluate Reverse Polish Notation', slug: 'evaluate-reverse-polish-notation', difficulty: 'Medium' },
        { name: 'Basic Calculator', slug: 'basic-calculator', difficulty: 'Hard' }
    ]},
    { category: 'Linked List', problems: [
        { name: 'Linked List Cycle', slug: 'linked-list-cycle', difficulty: 'Easy' },
        { name: 'Add Two Numbers', slug: 'add-two-numbers', difficulty: 'Medium' },
        { name: 'Merge Two Sorted Lists', slug: 'merge-two-sorted-lists', difficulty: 'Easy' },
        { name: 'Copy List with Random Pointer', slug: 'copy-list-with-random-pointer', difficulty: 'Medium' },
        { name: 'Reverse Linked List II', slug: 'reverse-linked-list-ii', difficulty: 'Medium' },
        { name: 'Reverse Nodes in k-Group', slug: 'reverse-nodes-in-k-group', difficulty: 'Hard' },
        { name: 'Remove Nth Node From End of List', slug: 'remove-nth-node-from-end-of-list', difficulty: 'Medium' },
        { name: 'Remove Duplicates from Sorted List II', slug: 'remove-duplicates-from-sorted-list-ii', difficulty: 'Medium' },
        { name: 'Rotate List', slug: 'rotate-list', difficulty: 'Medium' },
        { name: 'Partition List', slug: 'partition-list', difficulty: 'Medium' },
        { name: 'LRU Cache', slug: 'lru-cache', difficulty: 'Medium' }
    ]},
    { category: 'Binary Tree', problems: [
        { name: 'Maximum Depth of Binary Tree', slug: 'maximum-depth-of-binary-tree', difficulty: 'Easy' },
        { name: 'Same Tree', slug: 'same-tree', difficulty: 'Easy' },
        { name: 'Invert Binary Tree', slug: 'invert-binary-tree', difficulty: 'Easy' },
        { name: 'Symmetric Tree', slug: 'symmetric-tree', difficulty: 'Easy' },
        { name: 'Construct Binary Tree from Preorder and Inorder Traversal', slug: 'construct-binary-tree-from-preorder-and-inorder-traversal', difficulty: 'Medium' },
        { name: 'Construct Binary Tree from Inorder and Postorder Traversal', slug: 'construct-binary-tree-from-inorder-and-postorder-traversal', difficulty: 'Medium' },
        { name: 'Populating Next Right Pointers in Each Node II', slug: 'populating-next-right-pointers-in-each-node-ii', difficulty: 'Medium' },
        { name: 'Flatten Binary Tree to Linked List', slug: 'flatten-binary-tree-to-linked-list', difficulty: 'Medium' },
        { name: 'Path Sum', slug: 'path-sum', difficulty: 'Easy' },
        { name: 'Sum Root to Leaf Numbers', slug: 'sum-root-to-leaf-numbers', difficulty: 'Medium' },
        { name: 'Binary Tree Maximum Path Sum', slug: 'binary-tree-maximum-path-sum', difficulty: 'Hard' },
        { name: 'Binary Search Tree Iterator', slug: 'binary-search-tree-iterator', difficulty: 'Medium' },
        { name: 'Count Complete Tree Nodes', slug: 'count-complete-tree-nodes', difficulty: 'Easy' },
        { name: 'Lowest Common Ancestor of a Binary Tree', slug: 'lowest-common-ancestor-of-a-binary-tree', difficulty: 'Medium' },
        { name: 'Binary Tree Right Side View', slug: 'binary-tree-right-side-view', difficulty: 'Medium' },
        { name: 'Average of Levels in Binary Tree', slug: 'average-of-levels-in-binary-tree', difficulty: 'Easy' },
        { name: 'Binary Tree Level Order Traversal', slug: 'binary-tree-level-order-traversal', difficulty: 'Medium' },
        { name: 'Binary Tree Zigzag Level Order Traversal', slug: 'binary-tree-zigzag-level-order-traversal', difficulty: 'Medium' },
        { name: 'Minimum Absolute Difference in BST', slug: 'minimum-absolute-difference-in-bst', difficulty: 'Easy' },
        { name: 'Kth Smallest Element in a BST', slug: 'kth-smallest-element-in-a-bst', difficulty: 'Medium' },
        { name: 'Validate Binary Search Tree', slug: 'validate-binary-search-tree', difficulty: 'Medium' }
    ]},
    { category: 'Graph', problems: [
        { name: 'Number of Islands', slug: 'number-of-islands', difficulty: 'Medium' },
        { name: 'Surrounded Regions', slug: 'surrounded-regions', difficulty: 'Medium' },
        { name: 'Clone Graph', slug: 'clone-graph', difficulty: 'Medium' },
        { name: 'Evaluate Division', slug: 'evaluate-division', difficulty: 'Medium' },
        { name: 'Course Schedule', slug: 'course-schedule', difficulty: 'Medium' },
        { name: 'Course Schedule II', slug: 'course-schedule-ii', difficulty: 'Medium' },
        { name: 'Snakes and Ladders', slug: 'snakes-and-ladders', difficulty: 'Medium' },
        { name: 'Minimum Genetic Mutation', slug: 'minimum-genetic-mutation', difficulty: 'Medium' },
        { name: 'Word Ladder', slug: 'word-ladder', difficulty: 'Hard' }
    ]},
    { category: 'Dynamic Programming', problems: [
        { name: 'Climbing Stairs', slug: 'climbing-stairs', difficulty: 'Easy' },
        { name: 'House Robber', slug: 'house-robber', difficulty: 'Medium' },
        { name: 'Word Break', slug: 'word-break', difficulty: 'Medium' },
        { name: 'Coin Change', slug: 'coin-change', difficulty: 'Medium' },
        { name: 'Longest Increasing Subsequence', slug: 'longest-increasing-subsequence', difficulty: 'Medium' },
        { name: 'Triangle', slug: 'triangle', difficulty: 'Medium' },
        { name: 'Minimum Path Sum', slug: 'minimum-path-sum', difficulty: 'Medium' },
        { name: 'Unique Paths II', slug: 'unique-paths-ii', difficulty: 'Medium' },
        { name: 'Longest Palindromic Substring', slug: 'longest-palindromic-substring', difficulty: 'Medium' },
        { name: 'Interleaving String', slug: 'interleaving-string', difficulty: 'Medium' },
        { name: 'Edit Distance', slug: 'edit-distance', difficulty: 'Hard' },
        { name: 'Best Time to Buy and Sell Stock III', slug: 'best-time-to-buy-and-sell-stock-iii', difficulty: 'Hard' },
        { name: 'Best Time to Buy and Sell Stock IV', slug: 'best-time-to-buy-and-sell-stock-iv', difficulty: 'Hard' }
    ]}
];

const seedDB = async () => {
    try {
        await AptitudeTopic.deleteMany({});
        await CodingTopic.deleteMany({});
        
        await AptitudeTopic.insertMany(aptitudeTopics);
        
        let order = 1;
        const codingTopics = [];
        for (const cat of rawCodingTopics) {
            for (const prob of cat.problems) {
                codingTopics.push({
                    category: cat.category,
                    name: prob.name,
                    leetcodeUrl: `https://leetcode.com/problems/${prob.slug}/`,
                    difficulty: prob.difficulty,
                    orderIndex: order++
                });
            }
        }
        
        await CodingTopic.insertMany(codingTopics);
        
        console.log(`Successfully seeded ${aptitudeTopics.length} Aptitude topics and ${codingTopics.length} Coding topics.`);
        process.exit();
    } catch (error) {
        console.error("Seeding Error:", error);
        process.exit(1);
    }
};

seedDB();
