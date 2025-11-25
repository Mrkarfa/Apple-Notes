# Android Build Setup & Troubleshooting

## Current Issues

### ❌ Issue 1: Spaces in Path (RESOLVED)

**Error**: `export: 'Notes/AppleNotes': not a valid identifier`

**Solution**: Start Metro bundler separately:

```bash
# Terminal 1 - Start Metro
npm start

# Terminal 2 - Build Android (without packager)
npx react-native run-android --no-packager
```

### ❌ Issue 2: Missing Android SDK/Tools

**Errors**:

- `adb: command not found`
- `No emulators found`
- `./gradlew ENOENT`

**Required Setup**:

## Step-by-Step Android Setup

### 1. Install Android Studio

Download and install from: https://developer.android.com/studio

During installation, make sure to install:

- Android SDK
- Android SDK Platform
- Android Virtual Device (AVD)

### 2. Set Environment Variables

Add to your `~/.bashrc` or `~/.zshrc`:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
```

Then run:

```bash
source ~/.bashrc  # or source ~/.zshrc
```

### 3. Verify Android SDK Installation

```bash
# Check if adb is accessible
adb version

# Check SDK location
echo $ANDROID_HOME

# List available emulators
emulator -list-avds
```

### 4. Create Android Emulator (if needed)

Open Android Studio → Tools → Device Manager → Create Virtual Device

Or via command line:

```bash
# List available system images
sdkmanager --list

# Install a system image (example for API 34)
sdkmanager "system-images;android-34;google_apis;x86_64"

# Create AVD
avdmanager create avd -n Pixel_6_API_34 -k "system-images;android-34;google_apis;x86_64"
```

### 5. Start Emulator

```bash
# List available emulators
emulator -list-avds

# Start emulator (replace with your AVD name)
emulator -avd Pixel_6_API_34 &
```

Or start from Android Studio → Device Manager → Launch emulator

### 6. Generate Gradle Wrapper

```bash
cd "/home/skarfa/Work/Apple Notes/AppleNotes/android"

# If gradle is installed globally
gradle wrapper

# Or download wrapper manually
```

### 7. Build the App

Once emulator is running:

```bash
cd "/home/skarfa/Work/Apple Notes/AppleNotes"

# Terminal 1 - Metro Bundler
npm start

# Terminal 2 - Build & Install
npx react-native run-android --no-packager
```

## Alternative: Use Physical Device

### Android Device Setup

1. **Enable Developer Options** on your Android phone:
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times

2. **Enable USB Debugging**:
   - Settings → Developer Options → USB Debugging

3. **Connect via USB** and verify:

   ```bash
   adb devices
   ```

4. **Build and install**:
   ```bash
   npm start  # Terminal 1
   npx react-native run-android --no-packager  # Terminal 2
   ```

## Quick Diagnosis

Run React Native doctor to check setup:

```bash
npx react-native doctor
```

This will check:

- Node.js version
- Android SDK installation
- Android Studio
- Emulator setup
- Environment variables

## Common Errors & Solutions

### Error: "SDK location not found"

Create `local.properties` in `android/` folder:

```properties
sdk.dir=/home/YOUR_USERNAME/Android/Sdk
```

### Error: "Gradle wrapper not found"

```bash
cd android
gradle wrapper
cd ..
```

### Error: "No connected devices"

```bash
# Check devices
adb devices

# If empty, start emulator or connect phone
emulator -avd YOUR_AVD_NAME
```

### Error: "INSTALL_FAILED_INSUFFICIENT_STORAGE"

Free up space on emulator/device or wipe emulator data:

```bash
emulator -avd YOUR_AVD_NAME -wipe-data
```

## Simpler Alternative: Expo

If React Native CLI setup is too complex, consider using Expo:

```bash
# In a new folder
npx create-expo-app MyNotesApp --template blank-typescript

# Then move your src/ code and adjust for Expo
```

Expo handles Android/iOS builds automatically and doesn't require Android Studio for development.

## Next Steps After Successful Build

Once the app builds successfully:

1. **Verify** the HomeScreen loads
2. **Test** creating a note
3. **Check** storage (notes persist after app restart)
4. **Review** PROJECT_SUMMARY.md for next features to implement

## Questions?

If you continue having issues:

1. **Run diagnostics**: `npx react-native doctor`
2. **Check Android Studio** SDK Manager - ensure Android 13 (API 33) or 14 (API 34) is installed
3. **Look for errors** in Metro bundler terminal
4. **Check logcat**: `adb logcat | grep ReactNative`

##Recommended Path Forward\*\*

If Android setup is too complex right now, I recommend:

1. **Focus on code implementation first** - Build all the features (editor, AI, etc.)
2. **Test in web** - Use React Native Web for initial development
3. **Build Android later** - Once features are ready, set up Android properly

The codebase is ready and well-structured. The only blocker is the Android development environment setup, which is independent of our code.
