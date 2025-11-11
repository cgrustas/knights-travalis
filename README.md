# Knight's Travails

Knight's Travails is a graph traversal problem to find the shortest path for a knight to travel between any two squares on a standard 8x8 chessboard. Built as part of [The Odin Project](https://www.theodinproject.com/).

## Problem Description

A knight in chess moves in an "L" shape - two squares in one direction and one square perpendicular, or vice versa. Given this unique movement pattern, the challenge is to determine the minimum number of moves required for a knight to travel from any starting position to any destination on the board, and to output the exact path taken.

## Skills Demonstrated

Through completing this project, I have demonstrated proficiency in:

### Algorithms

- **Algorithm Selection**: Identified, then implemented an appropriate search algorithm (BFS) to guarantee finding the shortest path in an unweighted graph

### Data Structures

- **Graphs**: Working with graphs in JavaScript, identifying the correct representation (adjacency list) for this project
- **Queues**: Implemented for level-order traversal
- **Hash Maps**: Used JavaScript Maps to track visited coordinates and reconstruct the shortest path

### Software Engineering Practices

- **Functional Programming**: Understood how to work with graphs conceptually without the overhead of classes to represent graphs, adjacency lists, or coordinate

## Learning Outcomes

This project reinforced the importance of choosing appropriate data structures to match the problem constraints. For example, I used a JavaScript `Map` with stringified coordinates as keys (`"3,4"`) to track both visited positions and parent relationships in a single structure. While a 2D array could handle boolean visited tracking (`visited[x][y]`), storing parent positions becomes awkward - `cameFrom[x][y]` would need to hold another coordinate pair, requiring a 3D array or array of objects.

The `Map` approach provides a solution for both needs: the keys represent visited positions, while the key-value pairs store the graph edges for path reconstruction. Though stringifying coordinates feels somewhat inelegant, it provides a clean abstraction that avoids the complexity of nested array structures.

Coming from a Java background, my instinct was to create explicit `Graph`, `Vertex`, and `Edge` classes with formal relationships. However, The Odin Project's emphasis on treating the graph as implicit pushed me toward a functional approach with simple data structures. This paradigm shift mirrors the `Map` vs. `Array` choice: sometimes a slightly awkward representation that simplifies the overall algorithm is preferable to a "pure" approach that complicates implementation.
