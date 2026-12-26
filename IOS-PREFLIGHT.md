# Esne iOS candidate

Base: c6c0fcad03d595609d9e074aa6cd07d0936d2d84 (existing web repository). This branch preserves the original female/male GLB assets and 22 verified pose mappings.

- Capacitor 8.5.0 native iOS project, iOS 15+, scene lifecycle, provisional bundle ID `com.ugurbilgin.esne`, version 1.0 (1).
- Local, opt-in weekly routine notifications through Capacitor Local Notifications.
- Native offline runtime does not call AI Studio's TTS or character-discovery endpoints; voice uses the available local speech fallback. Fitness data remains local; no online service or analytics added.
- iOS safe areas, no pinch zoom, larger input font, bounded decoded frame and GPU bitmap caches. 3D sessions don't preload all 2D fallback sequences.
- Application icon and launch assets are based on the existing terracotta/cream theme.
- Build with the Bun lockfile: `bun install --frozen-lockfile`, `npm run lint`, `node --import tsx scripts/test-ios-preflight.ts`, `npm run ios:sync`. Then open `ios/App/App.xcodeproj` in Xcode on macOS; select signing team and verified app-specific bundle ID. Archive and upload only with authorization.
- TypeScript and Vite build, model integrity, all 22 mapping checks, notification schedule and LRU tests pass. Desktop Chromium viewport/WebGL smoke testing is not an actual iPhone test. App signing, App Store record, native notification delivery, native speech, App privacy review and real iPhone performance remain to be verified.
