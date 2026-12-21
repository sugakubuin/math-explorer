import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_5_1 } from '../figures/Figures';

export default function ModesOfOperation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ブロック暗号は、128 ビットなどの、決まった長さのブロックしか暗号化できません。一方、実際のメッセージは、ブロック長の何倍もの長さをもちます。長いメッセージを、ブロックに分けて、ブロック暗号を繰り返し使う方法が、動作モード（mode of operation）です。一見、各ブロックを別々に暗号化すればよさそうですが、それでは安全にならないことを、この節の最初に見ます。</p>

            <p className="leading-relaxed">この節では、ECB、CBC、CTR、GCM の 4 つのモードを定義し、安全性を調べます。ECB が安全でないことと、CBC と CTR が、ブロック暗号の安全性（PRP や PRF であること）から、選択平文攻撃に対して安全であることを示します。最後に、CBC と CTR に共通の弱点である展性と、それを補う認証付き暗号のモード GCM を、紹介します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ECB モードと CBC モード</h2>

            <p className="leading-relaxed">メッセージを <InlineMath math="b" /> ビットずつのブロック <InlineMath math="m = m_1 m_2 \cdots m_t" /> に分けて、ブロックごとにブロック暗号 <InlineMath math="E_k" /> を適用する、最も単純な方法が ECB モードです。</p>

            <ContentBox type="definition" title="Definition 2.5-1 (ECB モード)">
                <p>ブロック暗号 <InlineMath math="E" /> に対する<b>ECB モード（electronic codebook mode）</b>は、<InlineMath math="t" /> ブロックのメッセージ <InlineMath math="m_1 \cdots m_t" /> を、</p>
                <BlockMath math="c_i = E_k(m_i) \qquad (i = 1, \ldots, t)" />
                <p>と暗号化して、<InlineMath math="c = c_1 \cdots c_t" /> を暗号文とする方式である。復号は、<InlineMath math="m_i = D_k(c_i)" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-1 (同じブロックは同じ暗号文になる)">
                <p>4 ビットのブロックの小さなブロック暗号 <InlineMath math="E_k(x) = S(x \oplus k)" />（<InlineMath math="S" /> は Example 2.4-2 の表、鍵 <InlineMath math="k = 6" />）を使う。2 ブロックのメッセージ <InlineMath math="m = (3, 3)" /> を ECB モードで暗号化すると、両方のブロックが <InlineMath math="E_k(3) = S(3 \oplus 6) = S(5) = 0" /> になり、暗号文は <InlineMath math="(0, 0)" /> である。平文の 2 つのブロックが等しいことが、暗号文からそのまま分かる。</p>
            </ContentBox>

            <p className="leading-relaxed">この性質は、見た目以上に深刻な漏洩を引き起こします。たとえば、画像を ECB モードで暗号化すると、同じ色の領域が同じ暗号文のブロックになり、元の絵の輪郭が暗号文にそのまま見えます。これを、定義の言葉で述べると、次の定理になります。</p>

            <ContentBox type="theorem" title="Theorem 2.5-1 (ECB モードの安全性)">
                <p>ブロック暗号 <InlineMath math="E" /> の ECB モードは、メッセージが 2 ブロック以上のとき、EAV 安全ではない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>攻撃者 <InlineMath math="\mathcal{A}" /> は、ブロック <InlineMath math="x \ne y" /> を選び、2 ブロックのメッセージ <InlineMath math="m_0 = (x, x)" />、<InlineMath math="m_1 = (x, y)" /> を出力する。暗号文 <InlineMath math="(c_1, c_2)" /> を受け取ったら、<InlineMath math="c_1 = c_2" /> ならば <InlineMath math="b' = 0" />、そうでなければ <InlineMath math="b' = 1" /> と出力する。</p>
                <p className="mt-2"><InlineMath math="b = 0" /> のとき、<InlineMath math="c_1 = c_2 = E_k(x)" /> なので、<InlineMath math="b' = 0" /> である。<InlineMath math="b = 1" /> のとき、<InlineMath math="E_k" /> が置換（単射）なので <InlineMath math="c_2 = E_k(y) \ne E_k(x) = c_1" /> で、<InlineMath math="b' = 1" /> である。成功確率は 1 であり、EAV 安全の定義を満たさない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">ECB の欠点は、平文のブロックの値だけで暗号文が決まることでした。これを解消する、最も古典的な方法が、前のブロックの暗号文を、平文に混ぜてから暗号化する CBC モードです。最初に混ぜる値として、乱数の初期ベクトルを使います。</p>

            <ContentBox type="definition" title="Definition 2.5-2 (CBC モード)">
                <p>ブロック暗号 <InlineMath math="E" /> に対する<b>CBC モード（cipher block chaining mode）</b>は、一様な <InlineMath math="b" /> ビットの<b>初期ベクトル</b> <InlineMath math="c_0 = \mathrm{IV}" /> を選び、</p>
                <BlockMath math="c_i = E_k(m_i \oplus c_{i-1}) \qquad (i = 1, \ldots, t)" />
                <p>と暗号化して、<InlineMath math="(c_0, c_1, \ldots, c_t)" /> を暗号文とする方式である。復号は <InlineMath math="m_i = D_k(c_i) \oplus c_{i-1}" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-2 (CBC モードの計算)">
                <p>Example 2.5-1 と同じブロック暗号 <InlineMath math="E_k(x) = S(x \oplus 6)" /> で、メッセージ <InlineMath math="m = (3, 3)" />、初期ベクトル <InlineMath math="c_0 = 9" /> とする。</p>
                <BlockMath math="\begin{aligned} c_1 &= E_k(3 \oplus 9) = E_k(\mathrm{A}) = S(\mathrm{A} \oplus 6) = S(\mathrm{C}) = 4 \\ c_2 &= E_k(3 \oplus 4) = E_k(7) = S(7 \oplus 6) = S(1) = 5 \end{aligned}" />
                <p>暗号文は <InlineMath math="(9, 4, 5)" /> で、同じ平文のブロック 3 が、4 と 5 という異なる暗号文のブロックになった。復号は、<InlineMath math="D_k(y) = S^{-1}(y) \oplus 6" /> を使って、<InlineMath math="m_2 = D_k(5) \oplus 4 = (1 \oplus 6) \oplus 4 = 7 \oplus 4 = 3" />、<InlineMath math="m_1 = D_k(4) \oplus 9 = (\mathrm{C} \oplus 6) \oplus 9 = \mathrm{A} \oplus 9 = 3" /> である。</p>
            </ContentBox>

            <Figure label="Figure 2.5-1" caption={<>CBC モードと CTR モードの暗号化。CBC は、前の暗号文ブロックを平文に XOR してから、ブロック暗号 <InlineMath math="E_k" /> に通す。CTR は、カウンタを <InlineMath math="E_k" /> に通した値を、平文に XOR する。</>}>
                <Fig2_5_1 />
            </Figure>

            <p className="leading-relaxed">CBC モードは、初期ベクトルが毎回乱数なので、同じ平文でも暗号文が変わります。ブロック暗号が PRP であれば、選択平文攻撃に対して安全であることが、次のように示せます。ここでは、証明の主要な議論を示し、細部を省く概略とします。</p>

            <ContentBox type="theorem" title="Theorem 2.5-2 (CBC モードの安全性)">
                <p><InlineMath math="E" /> が PRP ならば、CBC モードは CPA 安全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。まず、<InlineMath math="E_k" /> を、ランダム置換、さらに、置換補題（Proposition 2.3-1）により、ランダム関数 <InlineMath math="f" /> に置き換える。この置き換えで、攻撃者の成功確率の変化は、PRP の識別の優位性と、<InlineMath math="Q^2/2^{b+1}" />（<InlineMath math="Q" /> は、暗号化に現れるブロックの総数で多項式）の和で抑えられ、無視できる。</p>
                <p className="mt-2"><InlineMath math="f" /> がランダム関数のとき、各ブロックの暗号文は、<InlineMath math="c_i = f(m_i \oplus c_{i-1})" /> で、関数 <InlineMath math="f" /> への入力 <InlineMath math="m_i \oplus c_{i-1}" /> が、それまでに <InlineMath math="f" /> に入力された値と異なれば、<InlineMath math="c_i" /> は、攻撃者の見たすべてのものと独立な一様乱数になる。チャレンジの暗号化で、最初のブロックの入力 <InlineMath math="m_1 \oplus \mathrm{IV}" /> は、初期ベクトルが一様な乱数なので、それまでの入力と衝突する確率が <InlineMath math="Q/2^b" /> 以下である。以降のブロックの入力も、直前の暗号文が一様乱数なので、同様に衝突の確率が小さい。衝突がなければ、チャレンジの暗号文は、一様乱数と同じ分布なので、<InlineMath math="b" /> について何も教えない。衝突する確率は、全体で <InlineMath math="O(Q^2/2^b)" /> で無視できる。したがって、成功確率は <InlineMath math="1/2" /> に無視できる量を加えた値以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">CTR モードと GCM モード</h2>

            <p className="leading-relaxed">CBC モードには、暗号化を、前のブロックの結果を待って順に計算しなければならない、という実装上の制約があります。もっと単純で、ブロックごとに独立に並列に計算できる方法が、カウンタ（counter）を使う CTR モードです。これは、Theorem 2.3-2 の方式の、乱数 <InlineMath math="r" /> を、連番に置き換えたものです。</p>

            <ContentBox type="definition" title="Definition 2.5-3 (CTR モード)">
                <p>ブロック暗号 <InlineMath math="E" />（あるいは PRF <InlineMath math="F" />）に対する<b>CTR モード（counter mode）</b>は、一様な <InlineMath math="b" /> ビットの<b>カウンタの初期値</b> <InlineMath math="c_0 = \mathrm{ctr}" /> を選び、</p>
                <BlockMath math="c_i = E_k(\mathrm{ctr} + i \bmod 2^b) \oplus m_i \qquad (i = 1, \ldots, t)" />
                <p>と暗号化して、<InlineMath math="(c_0, c_1, \ldots, c_t)" /> を暗号文とする方式である。復号は、同じ値 <InlineMath math="E_k(\mathrm{ctr} + i)" /> を、暗号文に XOR する（逆置換 <InlineMath math="D_k" /> は要らない）。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-3 (CTR モードの計算)">
                <p>Example 2.5-1 と同じ <InlineMath math="E_k(x) = S(x \oplus 6)" />、カウンタの初期値 <InlineMath math="\mathrm{ctr} = 8" />、メッセージ <InlineMath math="m = (3, 3, 3)" /> とする。カウンタ <InlineMath math="8, 9, \mathrm{A}" /> を暗号化した値は、</p>
                <BlockMath math="E_k(8) = S(\mathrm{E}) = 1, \quad E_k(9) = S(\mathrm{F}) = 2, \quad E_k(\mathrm{A}) = S(\mathrm{C}) = 4" />
                <p>で、暗号文は <InlineMath math="(8;\ 3 \oplus 1,\ 3 \oplus 2,\ 3 \oplus 4) = (8;\ 2,\ 1,\ 7)" /> である。同じ平文のブロック 3 が、カウンタが異なるために、3 つの異なる暗号文のブロックになる。</p>
            </ContentBox>

            <p className="leading-relaxed">CTR モードの安全性は、ブロック暗号を PRF とみなして、Theorem 2.3-2 と同じ手順で証明できます。違いは、「乱数が重ならない」という条件が、「カウンタの区間が重ならない」という条件に変わることです。</p>

            <ContentBox type="theorem" title="Theorem 2.5-3 (CTR モードの安全性)">
                <p><InlineMath math="F" /> が PRF ならば、CTR モードは CPA 安全である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 2.3-2 の証明の (1) と同様に、<InlineMath math="F_k" /> をランダム関数 <InlineMath math="f" /> に置き換えても、攻撃者の成功確率の変化は、PRF の識別の優位性で抑えられ、無視できる。</p>
                <p className="mt-2"><InlineMath math="f" /> がランダム関数のとき、攻撃者が <InlineMath math="f" /> について知るのは、暗号化オラクルの暗号文に使われた、カウンタの区間 <InlineMath math="\{\mathrm{ctr}_j + 1, \ldots, \mathrm{ctr}_j + t_j\}" /> での値だけである。チャレンジの暗号文のカウンタの区間 <InlineMath math="\{\mathrm{ctr}^* + 1, \ldots, \mathrm{ctr}^* + t^*\}" /> が、これらのどれとも重ならなければ、チャレンジで使う <InlineMath math="f" /> の値は、攻撃者の知らない独立な一様乱数で、暗号文は <InlineMath math="b" /> について何も教えない。</p>
                <p className="mt-2"><InlineMath math="\mathrm{ctr}^*" /> は一様なので、長さ <InlineMath math="t^*" /> の区間が、長さ <InlineMath math="t_j" /> の区間 1 つと重なる確率は、高々 <InlineMath math="(t^* + t_j - 1)/2^b" /> である。問い合わせ <InlineMath math="q" /> 回の和をとると、重なる確率は <InlineMath math="\displaystyle \bigl(q\, t^* + \sum_j t_j\bigr)/2^b" /> 以下で、分子は多項式なので、無視できる。したがって、成功確率は <InlineMath math="1/2" /> に無視できる量を加えた値以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">CBC と CTR は、盗聴に対しては安全ですが、暗号文の改ざんには、まったく無防備です。攻撃者が暗号文の一部を書き換えると、復号結果の対応する部分が、予測できる形で変わってしまいます。この性質を展性（てんせい、malleability）といいます。</p>

            <ContentBox type="proposition" title="Proposition 2.5-1 (CTR と CBC の展性)">
                <p>(1) CTR モードで、暗号文のブロック <InlineMath math="c_i" /> を <InlineMath math="c_i \oplus \delta" /> に替えると、復号結果の <InlineMath math="m_i" /> だけが <InlineMath math="m_i \oplus \delta" /> に変わり、ほかのブロックは変わらない。</p>
                <p>(2) CBC モードで、暗号文のブロック <InlineMath math="c_{i-1}" /> を <InlineMath math="c_{i-1} \oplus \delta" /> に替えると、復号結果の <InlineMath math="m_i" /> は <InlineMath math="m_i \oplus \delta" /> に変わる。ただし、復号結果の <InlineMath math="m_{i-1}" /> は、予測できない値に変わる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 復号は <InlineMath math="m_i = E_k(\mathrm{ctr} + i) \oplus c_i" /> で、<InlineMath math="c_i" /> だけが変わるので、<InlineMath math="E_k(\mathrm{ctr} + i) \oplus c_i \oplus \delta = m_i \oplus \delta" /> である。</p>
                <p className="mt-2">(2) 復号は <InlineMath math="m_i = D_k(c_i) \oplus c_{i-1}" /> で、<InlineMath math="c_i" /> が変わらず <InlineMath math="c_{i-1}" /> が <InlineMath math="c_{i-1} \oplus \delta" /> になるので、<InlineMath math="m_i \oplus \delta" /> を得る。一方、<InlineMath math="m_{i-1} = D_k(c_{i-1}) \oplus c_{i-2}" /> では、<InlineMath math="D_k" /> への入力が <InlineMath math="c_{i-1} \oplus \delta" /> に変わるので、出力は、鍵を知らなければ予測できない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">たとえば、銀行の振込の指示を、CTR モードで暗号化して送るとき、金額の位置が分かっていれば、攻撃者は、暗号文を書き換えて、金額を好きな値に変えられます。機密性だけの暗号は、改ざんを防げません。この問題に対処するのが、暗号化と認証を同時に行う、認証付き暗号（authenticated encryption）で、その代表が GCM モードです。</p>

            <ContentBox type="definition" title="Definition 2.5-4 (GCM モード)">
                <p>128 ビットのブロック暗号 <InlineMath math="E" /> に対する<b>GCM モード（Galois/counter mode）</b>は、96 ビットのナンス <InlineMath math="N" />、認証だけしたい付加データ <InlineMath math="A" />、平文 <InlineMath math="m" /> に対して、次を行う。</p>
                <p>(1) <InlineMath math="H = E_k(0^{128})" />、<InlineMath math="J_0 = N \| 0^{31}1" /> とおく。</p>
                <p>(2) カウンタ <InlineMath math="J_0 + 1, J_0 + 2, \ldots" /> による CTR モードで、平文 <InlineMath math="m" /> を暗号化して、暗号文 <InlineMath math="C" /> を得る。</p>
                <p>(3) <InlineMath math="A" /> と <InlineMath math="C" /> を 128 ビットのブロックに分けて並べ、最後に両者の長さを表すブロック <InlineMath math="L" /> を付けた列を <InlineMath math="X_1, \ldots, X_s" /> として、体 <InlineMath math="\mathbb{F}_{2^{128}}" /> で</p>
                <BlockMath math="\mathrm{GHASH}_H = X_1 H^{s} \oplus X_2 H^{s-1} \oplus \cdots \oplus X_s H" />
                <p>を計算する。</p>
                <p>(4) 認証タグを <InlineMath math="T = E_k(J_0) \oplus \mathrm{GHASH}_H" /> とし、<InlineMath math="(N, C, T)" /> を出力する。復号側は、タグを再計算して一致したときだけ、平文を出力する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.5-4 (暗号文が 1 ブロックのときの GCM のタグ)">
                <p>付加データ <InlineMath math="A" /> が空で、暗号文が 1 ブロック <InlineMath math="C = c_1" /> のとき、列は <InlineMath math="X_1 = c_1" /> と、長さのブロック <InlineMath math="X_2 = L = 0^{64} \| 0^{56}10000000" />（暗号文の長さ 128 ビットを 64 ビットの 2 進数で表したもの）の 2 つで、<InlineMath math="s = 2" /> である。したがって、</p>
                <BlockMath math="\mathrm{GHASH}_H = c_1 H^2 \oplus L H, \qquad T = E_k(J_0) \oplus c_1 H^2 \oplus L H" />
                <p>となる。<InlineMath math="c_1" /> の 1 ビットを書き換えると、<InlineMath math="H^2" /> の倍数だけタグが変わり、<InlineMath math="H" />（鍵 <InlineMath math="k" /> から作る秘密の値）を知らない攻撃者は、それに対応するタグを作れない。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="4 つのモードの比較">
                <p>ECB は、同じブロックが同じ暗号文になるので、通常の用途では使いません。CBC は、暗号化は逐次的ですが、復号は並列にできます。ただし、平文の長さをブロック長の倍数にそろえるパディングが必要で、その検査の結果が漏れる、パディングオラクル攻撃（padding oracle attack）が知られています。CTR は、並列に計算でき、パディングも不要ですが、展性があるので、別に MAC が要ります。</p>
                <p className="mt-2">GCM は、CTR 暗号化と、認証タグを組み合わせた、認証付き暗号です。現在の TLS などで標準的に使われます。ただし、同じ鍵でナンスを再利用すると、CTR の鍵ストリームの再利用に加えて、<InlineMath math="H" /> が漏れる可能性があり、認証も破られるので、ナンスの管理が重要です。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、擬似乱数生成器から出発して、ストリーム暗号、擬似乱数関数、ブロック暗号とその動作モードまで、共通鍵暗号の基本を学びました。どの安全性の証明も、「ある部品が安全ならば、全体も安全」という帰着の形でした。次の第 3 章では、機密性の次に重要な性質である、メッセージの完全性（改ざんの検出）を扱います。</p>

            <ContentBox type="note" title="§2.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ECB は、同じブロックを同じ暗号文にするので、EAV 安全でない（Definition 2.5-1、Theorem 2.5-1）。</li>
                    <li>CBC は、乱数の初期ベクトルを使い、ブロック暗号が PRP ならば CPA 安全である（Definition 2.5-2、Theorem 2.5-2）。</li>
                    <li>CTR は、カウンタの暗号化を平文に XOR し、PRF ならば CPA 安全である（Definition 2.5-3、Theorem 2.5-3）。</li>
                    <li>CBC と CTR は展性をもつ。GCM は、CTR と認証タグを組み合わせた認証付き暗号である（Proposition 2.5-1、Definition 2.5-4）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
