Tic-Tae-Toe Game

Line Maning --->board.css
display: grid;	Turns the .board div into a grid container. Its children (the squares) now get placed into grid cells.
repeat(3, 10rem)	“Make 3 columns, each 10rem wide.” It’s shorthand for 10rem 10rem 10rem.

in board.jsx
xIsNext is true when it’s X’s turn and false when it’s O’s turn. X goes first, so it starts as true