import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FieldsOfExtremalsWeierstrass() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">ルジャンドル条件やヤコビの条件は、第二変分、つまり小さな変化に対する性質を調べるものでした。本節では、傾きが大きく変わる比較曲線も含めて、極小であることを保証する十分条件を与えます。汎関数は次の形とし、<InlineMath math="F(x, u, p)" /> は <InlineMath math="C^2" /> 級とします。</p>
            <BlockMath math="J[u] = \int_a^b F(x, u(x), u'(x))\, dx" />

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">弱い極小と強い極小</h2>
            <p className="leading-relaxed">「近い関数」の意味を2通りに区別します。</p>

            <ContentBox type="definition" title="Definition 4.4-1 (弱い極小と強い極小)">
                <p>端点の値が同じ許容関数の中で、<InlineMath math="u_0" /> を考える。<InlineMath math="\max |u - u_0|" /> と <InlineMath math="\max |u' - u_0'|" /> がともに小さい <InlineMath math="u" /> に対して <InlineMath math="J[u] \geq J[u_0]" /> のとき、<InlineMath math="u_0" /> は<b>弱い極小（weak minimum）</b>を与えるという。<InlineMath math="\max |u - u_0|" /> が小さいだけの <InlineMath math="u" /> すべてに対して成り立つとき、<b>強い極小（strong minimum）</b>を与えるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (弱い極小だが強い極小でない)">
                <p><InlineMath math="F = p^2 + p^3" />、<InlineMath math="u(0) = u(1) = 0" /> とし、<InlineMath math="u_0 = 0" /> を考える。<InlineMath math="|u'| < 1" /> ならば <InlineMath math="F = u'^2 (1 + u') \geq 0" /> なので、弱い極小である。一方、小さい <InlineMath math="\varepsilon > 0" /> に対し、傾き <InlineMath math="-h/\varepsilon" /> で <InlineMath math="\varepsilon" /> まで下がって深さ <InlineMath math="h" /> に達し、あとは緩やかに <InlineMath math="0" /> へ戻る折れ線を考える。<InlineMath math="J" /> の主要項は <InlineMath math="-h^3/\varepsilon^2" /> なので、<InlineMath math="h" /> が小さくても負になる。角を丸めれば <InlineMath math="C^1" /> 級にできる。</p>
            </ContentBox>
            <p className="leading-relaxed">強い極小を調べるには、傾き <InlineMath math="p" /> の大きな違いを扱う道具が必要です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極値曲線の場とヒルベルトの不変積分</h2>
            <p className="leading-relaxed">比較したい曲線の近くを、極値曲線で隙間なく埋め尽くします。</p>

            <ContentBox type="definition" title="Definition 4.4-2 (極値曲線の場)">
                <p><InlineMath math="(x, u)" /> 平面の単連結な領域 <InlineMath math="D" /> で定義された <InlineMath math="C^1" /> 級関数 <InlineMath math="\pi(x, u)" /> があり、<InlineMath math="u' = \pi(x, u)" /> のすべての解がオイラー＝ラグランジュ方程式を満たすとき、これらの解の全体を<b>極値曲線の場（field of extremals）</b>といい、<InlineMath math="\pi" /> をその<b>勾配関数（slope function）</b>という。極値曲線 <InlineMath math="u_0" /> が場の曲線の1つであるとき、<InlineMath math="u_0" /> は場に<b>埋め込まれる</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-2 (平行な直線の場)">
                <p><InlineMath math="F = p^2" /> の極値曲線は直線である。<InlineMath math="u_0 = x" /> は、傾き <InlineMath math="1" /> の平行線 <InlineMath math="u = x + c" /> がつくる場 <InlineMath math="\pi = 1" /> に埋め込まれる。</p>
            </ContentBox>
            <p className="leading-relaxed">場があると、曲線の選び方によらない積分が作れます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (ヒルベルトの不変積分)">
                <p><InlineMath math="\pi" /> を <InlineMath math="D" /> の勾配関数とする。次の積分の値は、<InlineMath math="D" /> 内の曲線 <InlineMath math="u(x)" /> の両端点だけで決まる。ここで <InlineMath math="F" /> と <InlineMath math="F_p" /> は <InlineMath math="(x, u, \pi(x, u))" /> で評価する。</p>
                <BlockMath math="H[u] = \int_a^b \bigl( F + (u' - \pi) F_p \bigr)\, dx" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>被積分形式は <InlineMath math="M\, dx + N\, du" />（<InlineMath math="M = F - \pi F_p" />、<InlineMath math="N = F_p" />）である。単連結領域では <InlineMath math="M_u = N_x" /> を示せばよい。合成関数の微分より次を得る。</p>
                <BlockMath math="\begin{aligned} M_u &= F_u - \pi (F_{pu} + F_{pp} \pi_u), \\ N_x &= F_{px} + F_{pp} \pi_x \end{aligned}" />
                <p>差は <InlineMath math="M_u - N_x = F_u - F_{px} - \pi F_{pu} - F_{pp} (\pi_x + \pi \pi_u)" /> である。場の曲線 <InlineMath math="u' = \pi" /> に沿うと、<InlineMath math="F_p" /> の全微分は <InlineMath math="F_{px} + \pi F_{pu} + F_{pp} (\pi_x + \pi \pi_u)" /> なので、この差はオイラー＝ラグランジュ方程式により <InlineMath math="0" /> である。<InlineMath math="D" /> の各点を場の曲線が通るので、<InlineMath math="D" /> 全体で <InlineMath math="M_u = N_x" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">場の曲線そのものの上では <InlineMath math="u' = \pi" /> なので、<InlineMath math="H[u]" /> は <InlineMath math="J[u]" /> に一致します。この事実が十分条件を生みます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ワイエルシュトラスの十分条件</h2>
            <p className="leading-relaxed"><InlineMath math="J" /> と <InlineMath math="H" /> の被積分関数の差に、名前を付けます。</p>

            <ContentBox type="definition" title="Definition 4.4-3 (ワイエルシュトラスの過剰関数)">
                <p>次の関数を<b>ワイエルシュトラスの過剰関数（excess function、<InlineMath math="E" /> 関数）</b>という。</p>
                <BlockMath math="\begin{aligned} E(x, u, p, q) &= F(x, u, q) - F(x, u, p) \\ &\quad - (q - p) F_p(x, u, p) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-3 (過剰関数の計算)">
                <p><InlineMath math="F = p^2" /> では <InlineMath math="E = q^2 - p^2 - 2p(q - p) = (q - p)^2" /> で、常に <InlineMath math="0" /> 以上である。<InlineMath math="F = p^2 + p^3" /> では <InlineMath math="E(0, 0, 0, q) = q^2 (1 + q)" /> となり、<InlineMath math="q < -1" /> で負になる。</p>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="E" /> は、<InlineMath math="p" /> の関数 <InlineMath math="F" /> のグラフが接線より上にある量です。</p>

            <ContentBox type="theorem" title="Theorem 4.4-2 (ワイエルシュトラスの十分条件)">
                <p>極値曲線 <InlineMath math="u_0" /> が場 <InlineMath math="\pi" /> に埋め込まれ、<InlineMath math="D" /> のすべての点とすべての <InlineMath math="q" /> で <InlineMath math="E(x, u, \pi(x, u), q) \geq 0" /> とする。このとき、グラフが <InlineMath math="D" /> に含まれ、端点が一致するすべての <InlineMath math="u" /> について次が成り立つ。</p>
                <BlockMath math="J[u] \geq J[u_0]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u_0" /> は場の曲線なので <InlineMath math="J[u_0] = H[u_0]" /> である。<InlineMath math="u" /> と <InlineMath math="u_0" /> は端点が一致するので、Theorem 4.4-1 より <InlineMath math="H[u_0] = H[u]" /> である。よって次を得る。</p>
                <BlockMath math="J[u] - J[u_0] = J[u] - H[u] = \int_a^b E(x, u, \pi, u')\, dx" />
                <p>右辺の被積分関数は仮定により <InlineMath math="0" /> 以上である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="F" /> が <InlineMath math="p" /> について凸（<InlineMath math="F_{pp} \geq 0" />）ならば、<InlineMath math="E \geq 0" /> は自動的に成り立ちます。テイラーの定理により <InlineMath math="E = F_{pp} (q - p)^2 / 2" />（中間の点で評価）となるからです。</p>

            <ContentBox type="example" title="Example 4.4-4 (最短線)">
                <p><InlineMath math="F = \sqrt{1 + p^2}" /> は <InlineMath math="F_{pp} = (1 + p^2)^{-3/2} > 0" /> を満たす。2点を結ぶ線分は、平行線の場に埋め込まれる。したがって線分は、グラフで表されるすべての曲線の中で長さが最小である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="場の構成と共役点">
                <p>ヤコビの条件（共役点がないこと）は、<InlineMath math="u_0" /> の周りに場が作れることを保証します。例えば一方の端の少し外の点を通る極値曲線の束が、区間内で交わらなければ場になります。不変積分の値を端点の関数とみると、ハミルトン＝ヤコビ方程式の解になります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>強い極小は、傾きが大きく違う関数との比較も含む。</li>
                    <li>場の上では、ヒルベルトの不変積分が経路によらない。</li>
                    <li><InlineMath math="J[u] - J[u_0]" /> は、過剰関数 <InlineMath math="E" /> の積分で表せる。</li>
                    <li>場があり <InlineMath math="E \geq 0" /> ならば、<InlineMath math="u_0" /> は強い極小を与える。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
