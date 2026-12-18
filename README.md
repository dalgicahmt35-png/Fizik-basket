# Fizik Basket

Fizik Basket is a landscape Android learning game for practicing projectile motion in basketball.

## Features
- Two calculation challenges: solve launch speed from a fixed angle, or solve launch angle from a fixed speed.
- Given release height, hoop height and horizontal distance.
- Enter your calculated answer before shooting; the trajectory is hidden until the shot.
- Projectile-motion equations and a step-by-step solution panel.
- Animated shot, hoop illustration, score and progressive rounds.
- Runs as an Android app in a WebView.

## Build an APK
Pushes to `main` automatically start the **Build Android APK** workflow. You can also run it manually from the Actions tab. Download `fizik-basket-debug-apk` from the completed workflow run's Artifacts section.

The debug APK is for testing. For a Play Store release, a signed release build and signing credentials are required.

## Physics model
The game uses
`y = h0 + x tan(theta) - (g x²)/(2 v² cos²(theta))`
and evaluates the ball's position continuously against the hoop opening. The calculation panel explains the algebra for the current question.

## Local build
Requires Android SDK and Gradle 8.7:
`gradle assembleDebug`
