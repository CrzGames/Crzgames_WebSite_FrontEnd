<template>
  <main>
    <header>
      <h1>Privacy Policy</h1>
      <p>Last updated: September 1, 2024</p>
    </header>

    <section>
      <h2>Introduction</h2>
      <p>
        Welcome to CRZ Games. We value the privacy of our users and recognize the importance of protecting the
        information collected about them. This privacy policy describes how we handle personal information you provide
        or that we collect when you use our games.
      </p>
      <p>
        This policy specifically applies to the Android application "RC2D" developed by Corentin Recanzone for studio
        CrzGames (DEV-ALL) and available on Google Play.
      </p>
    </section>

    <section>
      <h2>Permissions and Data Usage</h2>
      <ul>
        <li><strong>OpenGL ES 2.0:</strong> We use this feature to enhance the graphical performance of our games.</li>
        <li>
          <strong>Touchscreen, Game Controllers, External Mouse Input:</strong> These permissions allow us to provide
          varied interactions in our games. We do not collect any personal data through these interfaces.
        </li>
        <li>
          <strong>Microphone:</strong> We may request access to the microphone, but we neither store nor record any
          sound without your explicit consent.
        </li>
        <li>
          <strong>Bluetooth:</strong> These permissions are necessary for game controller support. We do not access data
          from your Bluetooth device without your consent, nor do we use these permissions to determine your location.
        </li>
        <li>
          <strong>Location:</strong> We may request location permissions, but we do not collect or store your exact
          location information.
        </li>
        <li>
          <strong>Vibration:</strong> We use this feature to enhance the gaming experience, especially to provide haptic
          feedback. No data is collected from this feature.
        </li>
        <li>
          <strong>Audio Recording:</strong> Although we request this permission, we do not record any audio without your
          explicit consent.
        </li>
        <li>
          <strong>Internet:</strong> This permission is needed for certain features in our games, such as updates or
          multiplayer functionalities.
        </li>
      </ul>
    </section>

    <section>
      <h2>Minors and Family Policy</h2>
      <p>
        If one of the target audiences for your app is children, we are committed to complying with Google's Family
        Policy Requirements. We ask parents or legal guardians to consent to the collection and use of their children's
        data. We take measures to ensure that data from minor users is handled in accordance with these requirements.
      </p>
      <p>
        For minor users, we obtain parental consent before collecting or using their data. We also protect children's
        privacy by implementing appropriate security measures.
      </p>
    </section>

    <section>
      <h2>Security</h2>
      <p>
        We take measures to protect your information against loss, theft, misuse, unauthorized access, disclosure,
        alteration, and destruction.
      </p>
    </section>

    <section>
      <h2>Changes to this Privacy Policy</h2>
      <p>
        We may occasionally update this policy. When we do, we will update the "last updated" date at the top of the
        policy.
      </p>
    </section>

    <section>
      <h2>Contact Us</h2>
      <p>
        If you have questions about this privacy policy, please contact us at
        <a href="mailto:support@crzgames.com">support@crzgames.com</a>.
      </p>
    </section>

    <footer>
      <p>© {{ currentYear }} CrzGames. All rights reserved.</p>
    </footer>
  </main>
</template>

<script lang="ts" setup>
import { setMeta } from '@/plugins/crz-seo'
import { DateTime } from 'luxon'

/* SEO metadata */
setMeta({
  title: 'Android Privacy Policy',
})

/* DATA */
const currentYear: number = DateTime.now().year
</script>

<style lang="scss" scoped>
/* General styling */
main {
  font-family: 'Arial', sans-serif;
  color: #fff;
  background-color: rgba(57, 66, 92, 0.8);
  margin: 0;
  padding: 20px;
}

header {
  background-color: #e0a100;
  color: white;
  padding: 20px 0;
  text-align: center;
  margin-bottom: 30px;
}

header h1 {
  margin: 0;
  font-size: 2em;
}

header p {
  margin-top: 10px;
}

section {
  background-color: rgba(57, 66, 92, 0.8);
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 5px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
}

section h2 {
  font-size: 1.5em;
  border-bottom: 2px solid #e0a100;
  padding-bottom: 10px;
  margin-bottom: 20px;
}

ul {
  list-style-type: none;
  padding-left: 0;
}

ul li {
  padding: 10px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

ul li:last-child {
  border-bottom: none;
}

ul li strong {
  color: #e0a100;
}

footer {
  text-align: center;
  margin-top: 30px;
}

a {
  color: #e0a100;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
