# SARVAM Digitals – Reference Wedding Invitation

This project recreates the visual structure and design language visible in the supplied reference video: deep burgundy royal cover, gold ornamental detailing, twin decorated elephants, ivory save-the-date section, palace venue panel, event cards, framed photo gallery, traditional invitation panel, venue details and SARVAM Digitals footer.

## Start
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the localhost URL shown in the terminal.

## Production
Run `npm run build`. Deploy the generated `dist` folder to Netlify.

## Personalize
Edit the `wedding` object at the top of `src/main.jsx`. Update names, dates, event venue, location and invitation message. Replace the image URLs in the `gallery` array and the venue background URL with approved client photos.

## Music
Add a licensed MP3 named `music.mp3` to `public/`. The music control plays and pauses it after the visitor taps the button. Browsers do not allow autoplay with sound before user interaction.

## Included
All React components, styles, Vite configuration, HTML entry point and setup instructions are included. Remote sample photography and Google Fonts require internet access.
