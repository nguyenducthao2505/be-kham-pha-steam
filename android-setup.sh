#!/usr/bin/env bash
# Chạy sau "npx cap add android": gắn biểu tượng, màn hình chờ, toàn màn hình, khoá ký cố định, số phiên bản.
set -e
W=android/gradle/wrapper/gradle-wrapper.properties
if grep -q '^networkTimeout' $W; then sed -i 's/^networkTimeout=.*/networkTimeout=120000/' $W; else echo 'networkTimeout=120000' >> $W; fi
RES=android/app/src/main/res
for d in mdpi hdpi xhdpi xxhdpi xxxhdpi; do
  mkdir -p $RES/mipmap-$d
  cp android-icon-$d.png    $RES/mipmap-$d/ic_launcher.png
  cp android-icon-$d.png    $RES/mipmap-$d/ic_launcher_round.png
  cp android-icon-$d-fg.png $RES/mipmap-$d/ic_launcher_foreground.png
done
cat > $RES/values/ic_launcher_background.xml <<'XML'
<?xml version="1.0" encoding="utf-8"?>
<resources><color name="ic_launcher_background">#FDA33B</color></resources>
XML

# Màn hình chờ: nền trời xanh + biểu tượng ở giữa
pip install --quiet pillow
python3 - <<'PY'
import glob
from PIL import Image
icon = Image.open('icon-512.png').convert('RGBA')
for f in glob.glob('android/app/src/main/res/drawable*/splash.png'):
    w, h = Image.open(f).size
    bg = Image.new('RGBA', (w, h), '#9ad6f5')
    s = int(min(w, h) * 0.42)
    ic = icon.resize((s, s))
    bg.paste(ic, ((w - s) // 2, (h - s) // 2), ic)
    bg.convert('RGB').save(f)
PY

# Toàn màn hình, giữ màn hình sáng khi bé đang chơi
S=$RES/values/styles.xml
sed -i 's#<style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">#&\n        <item name="android:windowFullscreen">true</item>#' $S
MA=android/app/src/main/java/vn/bekhamphasteam/app/MainActivity.java
if [ -f "$MA" ]; then
cat > "$MA" <<'JAVA'
package vn.bekhamphasteam.app;

import android.os.Bundle;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        // cho phép Mèo Mít nói ngay, không cần bé chạm trước
        getBridge().getWebView().getSettings().setMediaPlaybackRequiresUserGesture(false);
        hideBars();
    }
    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideBars();
    }
    private void hideBars() {
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }
}
JAVA
fi

# Android 11+: khai báo dịch vụ đọc văn bản (dùng khi bố mẹ bật giọng đọc của máy)
M=android/app/src/main/AndroidManifest.xml
grep -q TTS_SERVICE $M || sed -i 's#<application#<queries><intent><action android:name="android.intent.action.TTS_SERVICE" /></intent></queries>\n    <application#' $M

# Khoá ký cố định (để cài bản mới đè lên bản cũ) + số phiên bản theo lần build
N=${GITHUB_RUN_NUMBER:-1}
G=android/app/build.gradle
sed -i "s/versionCode 1$/versionCode $N/; s/versionName \"1.0\"/versionName \"1.$N\"/" $G
cat >> $G <<GRADLE

android {
    signingConfigs {
        debug {
            storeFile file("../../debug.keystore")
            storePassword "android"
            keyAlias "androiddebugkey"
            keyPassword "android"
        }
    }
}
GRADLE
echo "Android setup xong (phiên bản 1.$N)"
