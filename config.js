// Add media here. A section stays hidden until it has at least one item.
// photos: put files in media/photos/ and list them, e.g. "media/photos/1.jpg"
// videos: put files in media/videos/ (mp4), e.g. "media/videos/1.mp4"
// how: steps for "طريقة شغلنا": { title: "...", text: "...", image: "media/photos/step1.jpg" } (image optional)
// hero: slides for the top slideshow. Each item is either a before/after pair
//   { before: "media/photos/x-before.jpg", after: "media/photos/x-after.jpg" }
//   or a single photo "media/photos/1.jpg". Add fit:"contain" to a pair if the
//   photos are portrait and must not be cropped.
// beforeAlt / afterAlt describe each photo for search engines and screen readers;
// "alt" does the same for a single photo. Leave them out and a general Arabic
// description is used.
// heroReplaceDefaults: true => show only the hero list, without the two sofa posts.
window.SITE_MEDIA = {
  hero: [
    { before: "media/photos/green-before.jpg?v=4", after: "media/photos/green-after.jpg?v=4",
      beforeAlt: "قبل الغسيل: كنبة خضراء - توب كلين", afterAlt: "بعد الغسيل: كنبة خضراء - توب كلين" },
    { before: "media/photos/beige-before.jpg?v=4", after: "media/photos/beige-after.jpg?v=4",
      beforeAlt: "قبل الغسيل: كنبة بيج - توب كلين", afterAlt: "بعد الغسيل: كنبة بيج - توب كلين" },
    { before: "media/photos/mattress-before.jpg?v=4", after: "media/photos/mattress-after.jpg?v=4",
      beforeAlt: "قبل الغسيل: مرتبة - توب كلين", afterAlt: "بعد الغسيل: مرتبة - توب كلين" },
    { before: "media/photos/chair1-before.jpg?v=4", after: "media/photos/chair1-after.jpg?v=4",
      beforeAlt: "قبل الغسيل: كرسي بيج - توب كلين", afterAlt: "بعد الغسيل: كرسي بيج - توب كلين" },
    { before: "media/photos/grey-before.jpg?v=4", after: "media/photos/grey-after.jpg?v=4",
      beforeAlt: "قبل الغسيل: كنبة كلاسيك - توب كلين", afterAlt: "بعد الغسيل: كنبة كلاسيك - توب كلين" },
    { before: "media/photos/cream-before.jpg?v=4", after: "media/photos/cream-after.jpg?v=4",
      beforeAlt: "قبل الغسيل: كنبة كريمي كلاسيك - توب كلين", afterAlt: "بعد الغسيل: كنبة كريمي كلاسيك - توب كلين" },
    { before: "media/photos/gold-before.jpg?v=4", after: "media/photos/gold-after.jpg?v=4",
      beforeAlt: "قبل الغسيل: كنبة ذهبية - توب كلين", afterAlt: "بعد الغسيل: كنبة ذهبية - توب كلين" },
    { before: "media/photos/pink-before.jpg?v=4", after: "media/photos/pink-after.jpg?v=4",
      beforeAlt: "قبل الغسيل: كنبة وردي - توب كلين", afterAlt: "بعد الغسيل: كنبة وردي - توب كلين" }
  ],
  heroReplaceDefaults: true,
  photos: [],
  videos: [],
  how: []
};
