---
title: E46 wireless charger
kind: case-study
order: 1
summary: A wireless phone charger that replaces the centre console tray in a BMW E46. Designed, printed, painted and fitted over two iterations.
cover: { src: ./cup-open.jpg, alt: "Beige centre console of a BMW E46 with an open cup holder and a phone resting in an angled charging cradle" }
wireframe:
  src: ./wireframe.png
  alt: "Line drawing of the wireless charger, showing its cup holder, sliding cover and angled phone cradle"
  callouts:
    - { text: Cup holder, x: 28, y: 65, side: below }
    - { text: Sliding cover, x: 36, y: 52, side: above }
    - { text: Angled phone cradle, x: 57, y: 29, side: above }
facts:
  - { label: Vehicle, value: BMW E46 3 Series }
  - { label: Year, value: "2025" }
  - { label: Type, value: Personal project }
  - { label: Tools, value: "Fusion 360, 3D printing in PETG" }
  - { label: Status, value: Fitted in the car }
sections:
  - heading: A 2000s console with nowhere for a phone
    text: |
      After Apple CarPlay was retrofitted to this E46, the phone still had nowhere good to live. It needed to charge, stay put in corners, and look like it belonged in the original interior.
    images:
      - { src: ./installed.jpg, alt: "The finished charger fitted in the console with the ribbed cup holder cover closed", caption: "The finished part, with the cup holder cover closed", size: full }
  - heading: "Iteration 1: get it to fit and charge"
    text: |
      The first iteration combined a cup holder and a flat charging tray in one part that clips into the console. The charging pad sits in its own carrier, which slides into the tray.

      I checked the layout against the iPhone 14 Pro and 14 Pro Max, then printed it, wired it in and tested it in the car.
    images:
      - { src: ./v1-mechanism.jpg, alt: "CAD view of the charging pad carrier sliding out of the tray", caption: Charging pad carrier, size: half }
      - { src: ./v1-in-use.jpg, alt: "CAD view of the tray holding a phone and a drink can", caption: Layout check with a phone and a can, size: half }
      - { src: ./v1-section.jpg, alt: "Section view through the cup holder and charging tray", caption: Section through the tray, size: third }
      - { src: ./v1-fit.jpg, alt: "End view of the part showing the side clips", caption: End view with side clips, size: third }
      - { src: ./v1-clip.jpg, alt: "Close CAD view of the charger clip under the phone", caption: Charger clip, size: third }
    video: { src: /video/e46-iteration-1.mp4, poster: /video/e46-iteration-1.jpg, caption: "Iteration 1 charging in the car, before paint" }
  - heading: "Iteration 2: use the space properly"
    text: |
      Iteration 1 worked, but it didn't make good use of the space. The second iteration tilts the phone into an angled cradle and adds a sliding cover for the cup holder. It was also the first version to stop the phone sliding in corners.
    images:
      - { src: ./v2-sketch.jpg, alt: "Side view line sketch of the angled cradle", caption: Side view sketch, size: full }
      - { src: ./v2-closed.jpg, alt: "Render of iteration 2 with the cup holder cover closed", caption: Cover closed, size: half }
      - { src: ./v2-phone.jpg, alt: "Render of iteration 2 with the cover open and a phone in the cradle", caption: "Cover open, phone in place", size: half }
  - heading: Wired into the car
    text: |
      Power is piggybacked from the car's 12 V socket, which is fed from the fuse box. A buck converter steps the voltage down for the wireless charger.
    images:
      - { src: ./wiring.png, alt: "Circuit diagram: the 12 V battery feeds the fuse box, then the 12 V socket. A buck converter is connected in parallel with the socket and supplies the wireless charger", caption: "Wiring diagram, redrawn from memory with IEC-style symbols", size: full }
  - heading: In the car
    text: |
      It took nine prints to get right. The final part was printed in PETG and painted by hand to match the interior. The phone stays in place through corners, and the console keeps its original look.
    images:
      - { src: ./cup-detail.jpg, alt: "Close view of the open cup holder beside the hazard switch", caption: Cup holder open, size: half }
      - { src: ./phone.jpg, alt: "A phone resting in the painted cradle", caption: Phone in the cradle, size: half }
    video: { src: /video/e46-iteration-2.mp4, poster: /video/e46-iteration-2.jpg, caption: Iteration 2 in use }
---
