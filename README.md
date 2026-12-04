# SnakeApp - CW07: Using Gestures

## Description

SnakeApp is a mobile application based on the classic
Snake game, developed using Expo, React Native and TypeScript.

The player controls the snake by swiping on the screen.
The snake grows and earns points every time it eats food.
The game ends when the snake hits a wall or its own body.

## Features

- Automatic snake movement.
- Gesture-based controls.
- Random food positions.
- Snake growth.
- Score system.
- Collision detection.
- Game Over screen.
- Restart button.

## Technologies

- Expo
- React Native
- TypeScript
- Expo Router
- React Native Gesture Handler
- React Native Safe Area Context
- Expo Vector Icons

## Project Structure

- components/
  - Food.tsx
  - Game.tsx
  - Header.tsx
  - Snake.tsx
- styles/
  - colors.ts
- types/
  - types.ts
- utils/
  - checkEatsFood.ts
  - checkGameOver.ts
  - randomFoodPosition.ts
- src/app/
  - index.tsx
  - _layout.tsx

## Installation

Install the dependencies:

```bash
npm install
```

Start the application:

```bash
npx expo start
```

Scan the QR code using Expo Go.

## How to Play

- Swipe up to move up.
- Swipe down to move down.
- Swipe left to move left.
- Swipe right to move right.
- Eat food to earn 10 points.
- Avoid walls and the snake's own body.
- Press the restart button to start a new game.

## Learning Outcomes

Through this activity, I learned how to use gesture
handlers, components, states and utility functions
to develop an interactive mobile application.

I also learned how to organize a React Native project
and update the user interface based on changes in
the game state.

## Activity

CW07: Using Gestures