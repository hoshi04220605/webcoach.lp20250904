$(function() {
  // ==== 質問（.faq-q）をクリックしたらAが開く処理 ====
  $('#faq .faq-q').on('click', function() {
    $(this).next('.faq-a').slideDown(300, function() {
      $(this).css('display', 'flex');
    });
  });
  // 回答（#faq .faq-a）をクリックしたらAは非表示
  $('#faq .faq-a').on('click', function() {
    $(this).slideUp(300);
  });

  // ==== お問い合わせフォーム入力できているかの処理 ====
  $('#contact-form').on('submit', function(e) {
    e.preventDefault(); // デフォルトの送信をキャンセル

    let isValid = true;
    // requiredの入力フィールドをチェック
    $('#contact-form [required]').each(function() {
      if ( ($(this).is(':checkbox') && !$(this).is(':checked')) ||
           (!$(this).is(':checkbox') && $(this).val().trim() === '') ) {
        isValid = false;
      }
    });

    if (isValid) {
      window.location.href = $(this).attr('action') + '?' + $(this).serialize();
    } else {
      alert('必須項目をすべて入力し、プライバシーポリシーに同意してください。');
    }
  });

  // ==== お問い合わせ確認フォーム ====
  const urlParams = new URLSearchParams(window.location.search);
  $('#confirm-name').text(urlParams.get('name'));
  $('#confirm-company').text(urlParams.get('company'));
  $('#confirm-department').text(urlParams.get('department'));
  $('#confirm-message').text(urlParams.get('message'));


   // ==== contact-ctaにホバーすると画像が変わる処理 ====
  const $contactCtaImages = $('a.contact-cta img'); 
  const defaultContactImgSrc = 'img/contact.png';
  const hoverContactImgSrc = 'img/contact_b.png';

  $contactCtaImages.each(function() {
    const $thisImg = $(this);

    $thisImg.on('mouseenter', function() {
      $thisImg.attr('src', hoverContactImgSrc);
    }).on('mouseleave', function() {
      $thisImg.attr('src', defaultContactImgSrc);
    });
  });

  // ヘッダーのcontact-cta
  const $headerContactCtaImage = $('#header .header-cta a[href="contact-form.html"] img');
  const defaultHeaderContactImgSrc = 'img/header_contact.png';
  const hoverHeaderContactImgSrc = 'img/contact_b.png';

  $headerContactCtaImage.on('mouseenter', function() {
    $(this).attr('src', hoverHeaderContactImgSrc);
  }).on('mouseleave', function() {
    $(this).attr('src', defaultHeaderContactImgSrc);
  });

  // レスポンシブ対応のヘッダー
  const $headerContactCtaMobileImage = $('#header .header-cta a[href="contact-form.html"] picture source[media="(max-width: 700px)"]');
  const defaultHeaderContactMobileImgSrc = 'img/contact-mobile.png';
  const hoverHeaderContactMobileImgSrc = 'img/contact-mobile_b.png'; 
  
  // Headerのimg
  const $headerCtaPictureImg = $('#header .header-cta a[href="contact-form.html"] img');

  $headerCtaPictureImg.on('mouseenter', function() {
    $(this).attr('src', hoverHeaderContactImgSrc);
  }).on('mouseleave', function() {
    if (window.matchMedia('(max-width: 700px)').matches) {
      $(this).attr('src', defaultHeaderContactMobileImgSrc);
    } else {
      $(this).attr('src', defaultHeaderContactImgSrc);
    }
  });

  // ==== contact-ctaがきらっと光るアニメーション ====
  const $contactCtas = $('a.contact-cta');

  function triggerShineAnimation() {
    $contactCtas.each(function() {
      const $this = $(this);
      $this.find('::before').css('animation', 'none'); 
      setTimeout(() => {
        $this.addClass('shine-active');
      }, 10);
    });
    // アニメーションが終わったらクラスを削除してリセット
    setTimeout(() => {
      $contactCtas.removeClass('shine-active');
    }, 700);
  }
  triggerShineAnimation();
  setInterval(triggerShineAnimation, 5500);


  // ==== お客様の声をスライドインアニメーション（通過するたびに再実行） ====
  const testimonialItems = document.querySelectorAll('#testimonials .testimonial-item');

  const options = {
    root: null, 
    rootMargin: '0px',
    threshold: 0.1 // 要素が10%見えたらコールバックを実行
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-animated');
      } else {
        entry.target.classList.remove('is-animated');
      }
    });
  }, options);
  // 各 testimonial-item を監視対象に追加
  testimonialItems.forEach(item => {
    observer.observe(item);
  });

  // ==== SECURITYがキラッと光るアニメーション ====
  const $safetyContainer = $('#safety .container');

  function triggerSecurityTextShine() {
    $safetyContainer.removeClass('shine-text');
    setTimeout(() => {
      $safetyContainer.addClass('shine-text');
    }, 10); 
  }

  triggerSecurityTextShine();
  setInterval(triggerSecurityTextShine, 3000); 

  // ==== 3つのBOXのスライドアニメーション ====
  const educationWrapper = document.querySelector('#education .threebox-wrapper');

  if (educationWrapper) {
    const educationObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.2 
    });

    educationObserver.observe(educationWrapper);
  }

  // ==== ページトップへ戻る右下のボタン ====
  const $pageTopBtn = $('#page-top-btn');
  const scrollShowPoint = $(window).height();

  $(window).on('scroll', function() {
    if ($(this).scrollTop() > scrollShowPoint) {
      $pageTopBtn.addClass('is-visible');
    } else {
      $pageTopBtn.removeClass('is-visible');
    }
  });
  // ボタンクリックでトップへ戻る
  $pageTopBtn.on('click', function(e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, 500); 
  });
});
