---
layout: layout
title: HTML Energy～生成AI時代にHTMLのパワーを見直してみる
description: フロントエンドカンファレンス東京2026のyamanokuの発表資料
lang: ja
---

## スピーカーノート

今日のスライドは、ひとつのHTML文書として作ってあります。改めて、発表タイトルは「HTML Energy～生成AI時代にHTMLのパワーを見直してみる」です。

`<body>`の開始タグから、ここからが本編に入ります。

2026年もまもなく終わりですね皆さんはいかが過ごしていたでしょうか。生成AIの波は未だ収まらず、内閣総理大臣も警鐘を鳴らす脆弱性や企業の個人情報・データ漏洩の問題が続くなど、開発者にとってはずっと落ち着かない一年だったように思います。

一方で、今年はWebにとって記念すべき年でもあります。一般に公開されてから今年で35年になります。1991年8月6日、ティム・バーナーズ＝リー氏が最初のウェブサイトを公開しました。文書を確認できるシステムだったものが、今や我々の生活になくてはならない存在になっています。

Webもただ存在していただけではなく、社会と共に進化を遂げています。まずはWeb 1.0と言われるもの。サーバーから返される静的なHTMLページを「見る」ことが目的だった時代です。

Geocities、そして日本では Infoseek。誰でも無料でサイトを置けた、あの頃の個人のウェブです。Geocitiesは1994年に始まって、2009年に閉じました。自分の言葉で、自分の好きなように作ったページが、そこにはたくさんありました。

Web 1.0と呼ばれている時代から進化を遂げたものがWeb 2.0です。Webコンテンツも動的に変化しうるものが生み出され、企業が運営するプラットフォームが中心となり人々がそこでコンテンツを共有し合う時代になりました。

1.0の頃と比較すると、Webは個人の集合体から徐々に商業性を帯びるようになりました。広告、成長、エンゲージメント。見られること、続くこと、広がることが、ページの価値になっていきます。

デザインも、効率のほうへ寄っていきました。フレームワークとデザインシステムが整って、画面は速く、同じように作れるようになりました。そのぶん、個人のサイトから手作りの感じが薄れてきた、と私は感じています。

そこに、生成AIという不可逆な要素が加わりました。似たデザインのページを、短時間でたくさん出せるようになった。バイブコーディングも広まりました。HTMLを、自分で書かなくてよくなったように見えます。効率や便利さだけが、その答えなのでしょうか。

毎日開いているのに、Webが近いようで、遠く感じるようになりました。自分の居場所が、どこにあるのかわからなくなる感覚です。

何を作りたいのか。何を求めているのか。何を目指しているのか。自分は何が何だかわからなくなってしまっていました。

自分が楽しかったあの頃の個人サイトというものを、今一度見直してみます。

今回の発表における個人サイトというものの定義しておきます。

個人の営みが見えること。自己表現の場で、独創性が強いこと。必ずしも、誰かにとって便利なものでなくてよいこと。ただ、そこにあるもの。ポートフォリオサイトを内包することもあります。便利さや効率とは、別の価値です。誰かの課題を解くためだけのページでなくてよい、という置き方です。

ここから、その価値に名前をつけてきた実践を見ていきます。別々の取り組みだと思っていますが、根底にある精神は同じだと思っています。

１つ目に紹介するのが、Brutalist Web Designです。ブルータリズムの建築という概念が元となっています。素材を隠さず、コンクリートの生の状態を見せる。Webでも、デフォルトの要素を活かして、過剰な装飾を避けます。HTMLの構造そのものが、前面に出てきます。

次の画面は、Handmade Web と Poetic Web です。

J.R. Carpenterさんの「[A Handmade Web](https://luckysoap.com/handmadeweb/)」は、ハンドメイド・ウェブをこう定義しています。

> I evoke the term “handmade web” to refer to web pages coded by hand rather than by software; web pages made and maintained by individuals rather than by businesses or corporations; web pages which are provisional, temporary, or one-of-a-kind; web pages which challenge conventions of reading, writing, design, ownership, privacy, security, or identity.

ソフトウェアではなく、手で書かれたページ。企業ではなく、個人が作り、維持しているページ。暫定的で、一時的で、他に同じものがないページ。読み方、書き方、デザイン、所有、プライバシー、セキュリティ、アイデンティティの慣習に挑むページ。Zineのような、個人の手仕事としてのWebです。

もう一方の Poetic Web について、Kristoffer Tjalveさんはこう話しています。詩の比喩や、暗示に共感している、と。

> Their sites look a bit different. Maybe they're a bit more idiosyncratic, maybe they're just very silly or there's something that makes them not very mainstream, they don’t follow the conventional wisdom of web design.

サイトの見た目が、少し違う。もう少し風変わりだったり、単にとてもおかしかったり、主流から外れていたりする。ウェブデザインの常識に、従っていない。

Chia Amisolaさんは、サイトを作ることを、自分をケアする行為だと話しています。手で作ることが、Webを人間的に保ついちばん直接的な方法だ、とも書いています。より手作りで、親密で、政治的であり、個人的であり、詩的な行為として、私は受け取っています。

2013年にはKyle Drakeさんが [Neocities](https://neocities.org/) を立ち上げました。Geocitiesが閉じたあとの、個人の置き場です。開設当時の言葉が、これです。

> The purpose of this project is not to inspire nostalgia. It's to rebuild the platform for us to be able to be creative again.

このプロジェクトの目的は、ノスタルジーを刺激することではない。私たちが再びクリエイティブになれるような、プラットフォームを再構築するためだ。

Neocitiesでは無料で、広告なしで、自分のサイトを作れます。ブラウザ内にHTMLエディタもあります。

次は [naru.pub](https://naru.pub/) です。韓国の、個人ウェブサイトのプラットフォームです。手で書いたサイトが並ぶ一方で、「AIアプリに依頼する」という作り方も、同じ画面にあります。手で書くことと、AIに頼むことが隣り合っています。

[Adring](https://adring.net/) という個人ウェブサイト同士で広告枠を交換するサービスもあります。広告を載せるとクレジットが貯まって、その分だけ、ほかの参加サイトに自分のサイトを出せます。かつてあった相互リンクという仕組みを、広告という形で再現しています。

最後に紹介するのが [diagram.website](https://diagram.website/) です。個人的で、小さなWebの実践を集めた地図です。HTML Energy、Handmade Web、Brutalist Websites、Poetic Web、Digital Gardens、Neocities、Geocities。今日出てきた言葉が、この一枚の中にいます。

これらの実践の中にある中で自分が最も興味をもったものがHTML Energyという取り組みです。

HTML EnergyはElliott CostさんとLaurel Schwulstさんが始めた運動です。現代で、HTMLのエネルギーを再評価しようという運動です。毎年一回、HTMLを自由に書く集まりを勧めています。名前は HTML Day です。8月8日に、世界のいろいろな場所で開かれています。

各地の様子が写真に残っています。芝生でタグを書いている人、輪になって座っている人、黄色い [Internet Phone Book](https://internetphonebook.net/) を持っている人。緑の円は、HTML Energyの印です。Webがまだ生きていることを、人の集まりとして見せています。

日本でもHTML Dayが開催されていました。主催者は北千住デザインさんです。

HTML Night in Tokyo です。今年のHTML Dayのプレイベントとして、8月7日に開催しました。会場では「HTMLの語彙はどこから来た？」という話も出ていました。正しい書き方を確認する会というより、HTMLについて話したくて集まる夜です。作ったものは [Neocities](https://htmldaytokyo.neocities.org/) などに残しています。

こちらが、今年の [HTML Day 2026](https://2026.html.energy/) です。8月8日、世界中でHTMLを書いて祝う日です。4年間、続いています。福岡、オタワ、ブリュッセル、ストラスブール。都市の一覧が、そのままページになっています。

そのなかの一つに私が主催したHTML Day 2026 in 東葛があります。

パンケーキにまつわる個人サイト、観覧車をアニメーションで動かす、潜水艦を沈めるゲーム。フリック入力。ダイアログを開く速さで競うページ。犬の紹介を横スクロールで見れるようにしたもの。参加者の一人はHTMLとの思い出が書いてあって、Infoseekの名前も出てきます。前半で出した言葉が、誰かの個人史として戻ってきます。

ここまで見てきたものを、HTMLそのものの性質に戻します。

HTMLのパワーは、寛容さ、読めること、表現の自由度です。タグが欠けていても、ブラウザは表示しようとします。ソースを開けば、構造がわかります。フレームワークの型から離れて、自分の好きな構造を組み立てられます。不完全さや、考えた痕跡が、ページに残ります。

生成AIで、平均的で、最適化されたページが簡単に出るようになった今だからこそ、自分で書く意味があります。

自分の痕跡を残すこと。不完全さを、そのまま置いておくこと。表現の自由を、手元に戻すこと。効率や規模とは違う、個人の居場所を作る行為です。

今日帰ってみたら、あなただけのHTMLを書いてみてください。

最後に発表者紹介です。私は yamanoku です。質問や感想、個人サイトにまつわる熱い思いなどをこの後もできたら嬉しいです。

以上で発表を終わります。ご清聴いただきありがとうございました。

## 参考文献

### HTML Energy

- [HTML Energy](https://html.energy/)
- [HTML Energy Events](https://html.energy/events.html)
- [HTML is writing, and a guide to running your own freewrite](https://html.energy/pages/html-is-writing-and-a-guide-to-running-your-own-freewrite/)
- [Imagine](https://html.energy/pages/imagine/)
- [write.html.energy](https://write.html.energy/)
- [HTML Day 2026](https://2026.html.energy/)
- [HTML Energy（Podcast）](https://podcasts.apple.com/us/podcast/html-energy/id1500840011)
- [HTML Energy — Library Stack](https://www.librarystack.org/html-energy/)
- [MIT Technology Review（2023-12-21）](https://www.technologyreview.com/2023/12/21/1084525/internet-whimsy-html-energy/)
- [Laurel Schwulst “My website is a shifting house next to a river of knowledge. What could yours be?”](https://thecreativeindependent.com/essays/laurel-schwulst-my-website-is-a-shifting-house-next-to-a-river-of-knowledge-what-could-yours-be/)
- [My website is a shifting house](https://laurelschwulst.com/e/my-website-is-a-shifting-house/)
- [Hosting Worlds: A Conversation with Laurel Schwulst](https://lullabymachine.com/essays/hosting-worlds)
- [Laurel Schwulst](https://laurelschwulst.com/)
- [HTML Day 2026 in 東葛](https://htmlday2026.toukatsu.dev/)
- [HTML Day Tokyo](https://htmldaytokyo.neocities.org/)

### Digital Garden

- [A Brief History & Ethos of the Digital Garden](https://maggieappleton.com/garden-history)
- [Digital Garden](https://maggieappleton.com/garden)
- [Andy Matuschak’s notes](https://notes.andymatuschak.org/)
- [Evergreen notes](https://notes.andymatuschak.org/z5E5QawiXCMbtNtupvxeoEX)
- [Five years of evergreen notes](https://andymatuschak.org/five-years-of-evergreen-notes/)

### Brutalist Web

- [Brutalist Websites](https://brutalistwebsites.com/)
- [The hottest trend in web design is intentionally ugly, unusable sites（The Washington Post）](https://www.washingtonpost.com/news/the-intersect/wp/2016/05/09/the-hottest-trend-in-web-design-is-intentionally-ugly-unusable-sites/)
- [The Split Personality Of Brutalist Web Development（Smashing Magazine）](https://www.smashingmagazine.com/2020/01/split-personality-brutalist-web-development/)
- [Brutal Web](https://www.brutalweb.com/)
- [Brutal Web への投稿](https://www.brutalweb.com/submit/)
- [Hacker News](https://news.ycombinator.com/)
- [Brutal Web — \[Neo\]-Brutalist Websites Gallery（Fountn）](https://fountn.design/resource/brutal-web-neo-brutalist-websites-gallery/)

### A Handmade Web

- [A Handmade Web](https://luckysoap.com/handmadeweb/)
- [Fishes & Flying Things](https://luckysoap.com/butterflies/parasite.html)
- [J.R. Carpenter — Web Projects](https://luckysoap.com/webprojects.html)
- [A Non-Linear Timeline of Twenty Years Online](https://luckysoap.com/lapsuslinguae/2013/09/a-non-linear-timeline-of-twenty-years-online/)
- [Making space for a handmade web（Chia Amisola）](https://techreport.ngo/engineering/making-space-for-a-handmade-web/)

### Poetic Web

- [Poetic Web](https://poeticweb.com/)
- [whenwe.love](https://whenwe.love/)
- [moving](https://everythingi.love/world/whenwelove/moving.html)
- [Chia Amisola](https://chia.design/)
- [everythingi.love](https://everythingi.love/gallery.html)
- [Dreaming of a Poetic Web（School for Poetic Computation）](https://sfpc.study/blog/a-poetic-web)
- [HTTPoetics](https://sfpc.study/sessions/summer-25/httpoetics)
- [Becoming Hypertext](https://sfpc.study/sessions/future-schools/becoming-hypertext)
- [Internet Phone Book](https://internetphonebook.net/)
- [Elliott Cost & Kristoffer Tjalve — Internet Phone Book（It’s Nice That）](https://www.itsnicethat.com/articles/elliott-cost-kristoffer-tjalve-internet-phone-book-publication-project-300925)
- [It’s Nice That（2026-01-12）](https://www.itsnicethat.com/features/forward-thinking-open-your-laptop-digital-creative-industry-120126)
- [Paging the Poetic Web（Are.na Editorial）](https://www.are.na/editorial/paging-the-poetic-web)
- [Internet Phone Book on Are.na](https://sandbox.elliott.computer/ipb/)

### 最初のウェブ、個人サイト

- [World Wide Web](https://info.cern.ch/hypertext/WWW/TheProject.html)
- [Neocities](https://neocities.org/)
- [Making the Web Fun Again（Kyle Drake, 2013）](https://web.archive.org/web/20150607191157/https://neocities.org/blog/making-the-web-fun-again)
- [XXIIVV](https://wiki.xxiivv.com/)
- [naru.pub](https://naru.pub/)
- [Adring](https://adring.net/)
- [diagram.website](https://diagram.website/)
