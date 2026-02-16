/**
 * Gomoku Game Module
 * 五子棋游戏逻辑
 */

const BOARD_SIZE = 15;
const EMPTY = 0;
const BLACK = 1;
const WHITE = 2;

/**
 * 创建初始棋盘
 * @returns {number[][]} 15x15 的空棋盘
 */
function createBoard() {
    return Array(BOARD_SIZE).fill(null).map(() => Array(BOARD_SIZE).fill(EMPTY));
}

/**
 * 游戏状态
 */
let board = createBoard();
let currentPlayer = BLACK;
let gameOver = false;

/**
 * 获取玩家名称
 * @param {number} player - 玩家标识 (BLACK 或 WHITE)
 * @returns {string} 玩家名称
 */
function getPlayerName(player) {
    return player === BLACK ? '黑棋' : '白棋';
}

/**
 * 在棋盘上落子
 * @param {number} row - 行索引 (0-14)
 * @param {number} col - 列索引 (0-14)
 * @returns {boolean} 是否落子成功
 */
function placePiece(row, col) {
    if (gameOver || board[row][col] !== EMPTY) {
        return false;
    }
    board[row][col] = currentPlayer;
    return true;
}

/**
 * 检查是否获胜
 * @param {number} player - 玩家标识
 * @returns {boolean} 是否获胜
 */
function checkWin(player) {
    // 检查水平方向
    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col <= BOARD_SIZE - 5; col++) {
            if (checkLine(row, col, 0, 1, player)) {
                return true;
            }
        }
    }

    // 检查垂直方向
    for (let row = 0; row <= BOARD_SIZE - 5; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            if (checkLine(row, col, 1, 0, player)) {
                return true;
            }
        }
    }

    // 检查对角线方向
    for (let row = 0; row <= BOARD_SIZE - 5; row++) {
        for (let col = 0; col <= BOARD_SIZE - 5; col++) {
            if (checkLine(row, col, 1, 1, player)) {
                return true;
            }
        }
    }

    // 检查反对角线方向
    for (let row = 4; row < BOARD_SIZE; row++) {
        for (let col = 0; col <= BOARD_SIZE - 5; col++) {
            if (checkLine(row, col, -1, 1, player)) {
                return true;
            }
        }
    }

    return false;
}

/**
 * 检查一条线上是否有五子
 * @param {number} startRow - 起始行
 * @param {number} startCol - 起始列
 * @param {number} rowDir - 行方向增量
 * @param {number} colDir - 列方向增量
 * @param {number} player - 玩家标识
 * @returns {boolean} 是否形成五子连线
 */
function checkLine(startRow, startCol, rowDir, colDir, player) {
    for (let i = 0; i < 5; i++) {
        const row = startRow + i * rowDir;
        const col = startCol + i * colDir;
        if (board[row][col] !== player) {
            return false;
        }
    }
    return true;
}

/**
 * 切换当前玩家
 */
function switchPlayer() {
    currentPlayer = currentPlayer === BLACK ? WHITE : BLACK;
}

/**
 * 重新开始游戏
 */
function restartGame() {
    board = createBoard();
    currentPlayer = BLACK;
    gameOver = false;
}

/**
 * 检查棋盘是否已满
 * @returns {boolean} 棋盘是否已满
 */
function isBoardFull() {
    return board.every(row => row.every(cell => cell !== EMPTY));
}

/**
 * 渲染棋盘到 DOM
 */
function renderBoard() {
    const boardElement = document.getElementById('board');
    boardElement.innerHTML = '';

    for (let row = 0; row < BOARD_SIZE; row++) {
        for (let col = 0; col < BOARD_SIZE; col++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = row;
            cell.dataset.col = col;

            if (board[row][col] !== EMPTY) {
                cell.classList.add('occupied');
                const piece = document.createElement('div');
                piece.className = `piece ${board[row][col] === BLACK ? 'black' : 'white'}`;
                cell.appendChild(piece);
            }

            cell.addEventListener('click', handleCellClick);
            boardElement.appendChild(cell);
        }
    }
}

/**
 * 更新玩家指示器
 */
function updatePlayerIndicator() {
    const indicator = document.getElementById('player-indicator');
    indicator.textContent = getPlayerName(currentPlayer);
    indicator.className = currentPlayer === WHITE ? 'white' : '';
}

/**
 * 显示获胜消息
 * @param {string} winner - 获胜者名称
 */
function showWinnerMessage(winner) {
    const messageElement = document.getElementById('winner-message');
    messageElement.textContent = `${winner} 获胜！`;
    messageElement.classList.remove('hidden');
}

/**
 * 隐藏获胜消息
 */
function hideWinnerMessage() {
    const messageElement = document.getElementById('winner-message');
    messageElement.classList.add('hidden');
}

/**
 * 处理单元格点击事件
 * @param {Event} event - 点击事件
 */
function handleCellClick(event) {
    const cell = event.currentTarget;
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);
    console.log('Click:', row, col, 'Current Player:', currentPlayer);

    if (placePiece(row, col)) {
        renderBoard();

        if (checkWin(currentPlayer)) {
            gameOver = true;
            showWinnerMessage(getPlayerName(currentPlayer));
        } else if (isBoardFull()) {
            gameOver = true;
            showWinnerMessage('平局');
        } else {
            switchPlayer();
            updatePlayerIndicator();
        }
    }
}

/**
 * 初始化游戏
 */
export function initGame() {
    renderBoard();
    updatePlayerIndicator();
    hideWinnerMessage();

    document.getElementById('restart-btn').addEventListener('click', () => {
        restartGame();
        renderBoard();
        updatePlayerIndicator();
        hideWinnerMessage();
    });
}

// 初始化游戏 - 处理模块加载时序问题
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}
