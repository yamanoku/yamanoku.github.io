---
layout: layout
title: HTML Energy～生成AI時代にHTMLのパワーを見直してみる
description: フロントエンドカンファレンス東京2026のyamanokuの発表資料
lang: ja
---

[日本語](../ja/) / [English](../en/)

## スライド

[Speaker Deck](https://speakerdeck.com/yamanoku/believe-html-energy)

## スピーカーノート

今日のスライドは、ひとつのHTML文書として作ってあります。改めて、発表タイトルは「HTML Energy～生成AI時代にHTMLのパワーを見直してみる」です。

`<body>`の開始タグから、ここからが本編に入ります。

2026年もまもなく終わりですね皆さんはいかが過ごしていたでしょうか。生成AIの波は未だ収まらず、内閣総理大臣も警鐘を鳴らす脆弱性や企業の個人情報・データ漏洩の問題が続くなど、開発者にとってはずっと落ち着かない一年だったように思います。

一方で、今年はWebにとって記念すべき年でもあります。一般に公開されてから今年で35年になります。文書を確認できるシステムだったものが、今や我々の生活になくてはならない存在になっています。

Webもただ存在していただけではなく、社会と共に進化を遂げています。まずはWeb 1.0と言われるもの。サーバーから返される静的なHTMLページを「見る」ことが目的だった時代です。文章だけの「テキストサイト」というものを中心として、Webの世界は広まっていきました。

Yahoo!JapanのGeocities、Infoseekのisweb。誰でも無料でサイトを置けた、あの頃のWebです。自分の言葉で、自分の好きなように作ったページが、そこにはたくさんありました。ただ様々なサイトを抱えてくれていた2つのサービスは今はもうありません。iswebは2010年10月にサービスが終了され、Geocitiesは2019年に終了しました。

あの頃楽しかったことは「個人サイト」を作ることでした。今考えてみると大した実績もなく発表するものもない若者が自分の城を作れたという感動がそこにはありました。自分のドメインではなく、レンタルサーバーのドメインだったものだとしても、そこに自分の痕跡を残すことができたという感動がありました。

Web 1.0と呼ばれている時代から進化を遂げたものがWeb 2.0です。Webコンテンツも動的に変化しうるものが生み出され、企業が運営するプラットフォームが中心となり人々がそこでコンテンツを共有し、交流できる時代になりました。

1.0の頃と比較すると、Webは個人の集合体から徐々に商業性を帯びるようになりました。広告、成長、エンゲージメント。見られること、続くこと、広がることが、ページの価値になっていきます。

デザインも、効率のほうへ寄っていきました。フレームワークとデザインシステムが整って、画面は速く、同じように作れるようになりました。

そこに、生成AIという不可逆な要素が加わりました。似たデザインのページを、短時間でたくさん出せるようになった。バイブコーディングも広まりました。HTMLを今さら自分で書かなくてよくなったように見えます。

こうした便利になっていく日々が続く中、私にとってはWebが近くにあるものの、なぜか遠く感じるようになりました。自分の居場所が、どこにあるのかわからなくなる感覚があります。

何を作りたいのか。何を求めているのか。何を目指しているのか。自分は何が何だかわからなくなってしまっていました。

楽しかったものってなんだっけ、を振り返ってみると個人サイトを作って発表していた頃を思い出しました。自分はあの現体験をもう一度思い出すために今一度個人サイトの今についてを見直してみました。

今回の発表では世界各地の個人サイトにまつわる動きについてを振り返りつつ、その中で自分が気付けたHTMLのパワーというものについてを紹介していきます。

まず、今回の発表における「個人サイト」というものの定義しておきます。

個人の営みが見えること。自己表現の場で、独創性が強いこと。必ずしも、誰かにとって便利なものでなくてよいこと。ただ、そこにあるもの。ポートフォリオサイトを内包することもあります。便利さや効率とは、別の価値です。誰かの課題を解くためだけのページでなくてよい、という置き方です。

ここから、その価値に名前をつけてきた実践を見ていきます。別々の取り組みだと思っていますが、根底にある精神は同じだと思っています。

最初に紹介するのが、Brutal Webです。ブルータリズムの建築という概念が元となっています。素材を隠さず、コンクリートの生の状態を見せる。Webでも、デフォルトの要素を活かして、過剰な装飾を避けます。HTMLの構造そのものが、前面に出てきます。

私の個人サイトもむき出しのHTMLを表現するような形をしており、意図的なものではないのですが、Brutal Webの精神を勝手に感じています。

「手作り」という文脈で、A Handmade Web という取り組みもあります。これは今までCMSやノーコードなもので一定形として作られていたものを自らの手で書き直していくという営みです。いわゆるDIYのようなものや、ZINE作りのようなものをWebサイトを作ることにも反映していくという考え方です。

Poetic Webについては、なんらかの目的や意味をもつものよりも、より感覚的で自分たちで意味を探していくといった営みを指しています。サイトの見た目が、少し違う。もう少し風変わりだったり、単にとてもおかしかったり、主流から外れていたりする。ウェブデザインの常識に、従っていない。それすらも受け入れていくという考え方です。

2013年にはGeocitiesの精神的後継なプラットフォームである [Neocities](https://neocities.org/) が立ち上がりました。このプロジェクトの目的は、ノスタルジーに浸ることではなく、私たちが再びクリエイティブになれるような、プラットフォームを再構築するためだと語っています。Neocitiesでは無料で、広告なしで、自分のサイトを作れます。ブラウザ内にHTMLエディタもあります。

韓国でも個人Webサイトのプラットフォームとして [naru.pub](https://naru.pub/) というものがあります。手で書いたサイトが並ぶ一方で、「AIアプリに依頼する」という作り方も、同じ画面にあります。手で書くことと、AIに頼むことがハイブリットに融合されています。

個人サイトという形とは別になりますが、[Adring](https://adring.net/) サービスについても紹介させてください。かつてあった相互リンクという営みを、広告という形で再現しています。広告を載せるとクレジットが貯まって、その分だけ、ほかの参加サイトに自分のサイトを出せるようです。

これまで紹介した小さな手作りWebの系譜を集めた地図である [diagram.website](https://diagram.website/) も最後に紹介します。今日出てきた言葉が、この一枚の地図の中に含まれています。

これらの実践の中にある中で、自分が最も興味をもったものがHTML Energyという取り組みです。

HTML EnergyはElliott CostさんとLaurel Schwulstさんが始めた運動です。現代で、HTMLのエネルギーを再評価しようという運動です。毎年一回、HTMLを自由に書く集まりを勧めています。名前は HTML Day です。8月8日に、世界のいろいろな場所で開かれています。

各地の様子が写真に残っています。芝生でタグを書いている人、輪になって座っている人。緑の円は、HTML Energyの印です。Webがまだ生きていることを、人の集まりとして見せています。

実は日本でもHTML Dayが開催されていました。東京で開催され、主催者は北千住デザインさんという方です。

私はこうした人々が集まってHTMLを書くという営みへの興味が強くなり、自分も似た形で集まりを作ってみたいと思い、HTML Night in Tokyo というイベントを立ち上げました。

今年のHTML Dayのプレイベントとして、8月7日に都内で開催しました。HTMLの正しい書き方を確認する会というより、HTMLについて好きなことを話したい人が集まれる場を作りました。

そしてこちらが、今年の [HTML Day 2026](https://2026.html.energy/) です。今年も世界各地でHTML DAYが開催され、その都市の一覧がそのままページになっています。

そのなかの一つに私が主催した[HTML Day 2026 in 東葛](https://htmlday2026.toukatsu.dev/)があります。

パンケーキにまつわる個人サイト、観覧車をアニメーションで動かす、潜水艦を沈めるゲーム。フリック入力。ダイアログを開く速さで競うページ。犬の紹介を横スクロールで見れるようにしたもの。参加者の一人はHTMLとの思い出が書いてあって、Infoseekの名前も出てきます。前半で出した言葉が、誰かの個人史として戻ってきます。

HTMLのパワーは、寛容さ、読めること、表現の自由度です。タグが欠けていても、ブラウザは表示しようとします。ソースを開けば、構造がわかります。フレームワークの型から離れて、自分の好きな構造を組み立てられます。不完全さや、考えた痕跡が、ページに残ります。

生成AIで、平均的で、最適化されたページが簡単に出るようになった今だからこそ、HTMLを自分の手で書く意味があると思っています。今日帰ってみたら、あなただけのHTMLを書いてみてください。

最後に発表者紹介です。私は yamanoku です。質問や感想、個人サイトにまつわる熱い思いなどお話しをできたら嬉しいです。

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
