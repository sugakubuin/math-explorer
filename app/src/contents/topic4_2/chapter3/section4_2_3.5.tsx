import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_5_1 } from '../figures/Figures';

export default function HolomorphicMapsAndRiemannHurwitz() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">リーマン面の間の正則写像は、局所的には <InlineMath math="z \mapsto z^m" /> という単純な形をしています。本節ではこの事実から、写像の次数と、種数と分岐を結びつけるリーマン＝フルヴィッツの公式を導きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">写像の様子を調べるには、まず1点の近くでの形を知る必要があります。座標をうまく選ぶと、どの正則写像も非常に簡単な形になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">局所標準形と分岐</h2>

            <ContentBox type="theorem" title="Theorem 3.5-1 (局所標準形)">
                <p><InlineMath math="f : X \to Y" /> を定数でない正則写像、<InlineMath math="p \in X" /> とする。<InlineMath math="p" /> と <InlineMath math="f(p)" /> を原点に写すチャート <InlineMath math="z, w" /> と整数 <InlineMath math="m \ge 1" /> で、<InlineMath math="f" /> が</p>
                <BlockMath math="w = z^m" />
                <p>と表されるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意のチャートで <InlineMath math="f" /> を <InlineMath math="F(t)" />、<InlineMath math="F(0) = 0" /> と表す。Theorem 3.1-1 より <InlineMath math="F" /> は恒等的に <InlineMath math="0" /> でないので <InlineMath math="F(t) = t^m h(t)" />、<InlineMath math="h(0) \ne 0" /> と書ける。原点の近くで <InlineMath math="h" /> の <InlineMath math="m" /> 乗根 <InlineMath math="k" />（<InlineMath math="k^m = h" />）がとれる。<InlineMath math="z = t\,k(t)" /> は <InlineMath math="z'(0) = k(0) \ne 0" /> より新しい座標で、<InlineMath math="F = z^m" /> となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="m" /> はチャートの取り方によりません。<InlineMath math="p" /> の近くの点が <InlineMath math="f" /> で何対1に写るかを表すからです。</p>

            <ContentBox type="definition" title="Definition 3.5-1 (分岐指数と分岐点)">
                <p>Theorem 3.5-1 の <InlineMath math="m" /> を <InlineMath math="f" /> の <InlineMath math="p" /> における<b>分岐指数（ramification index）</b>といい <InlineMath math="e_p" /> と書く。<InlineMath math="e_p \ge 2" /> の点を<b>分岐点</b>、その像を<b>分岐値</b>という。和</p>
                <BlockMath math="R_f = \sum_{p \in X} (e_p - 1)" />
                <p>を<b>分岐次数（総分岐数）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 (べき写像)">
                <p><InlineMath math="f(z) = z^n" /> を <InlineMath math="\hat{\mathbb{C}}" /> から自身への写像とする。分岐点は <InlineMath math="0" /> と <InlineMath math="\infty" /> で <InlineMath math="e_0 = e_\infty = n" />、<InlineMath math="R_f = 2(n-1)" /> である。</p>
            </ContentBox>

            <Figure label="Figure 3.5-1" caption={<><InlineMath math="z^3" /> の分岐。</>}>
                <Fig3_5_1 />
            </Figure>
            <p className="leading-relaxed">局所標準形から、位相的な性質がすぐに従います。定数でない正則写像は開写像です。また、始域がコンパクトなら像は開かつ閉なので、<InlineMath math="f" /> は全射で終域もコンパクトです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">局所的には、何対1の写像かが点ごとに決まりました。面全体で数えると、この数が行き先の点によらないという著しい性質が現れます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">写像の次数</h2>

            <ContentBox type="theorem" title="Theorem 3.5-2 (次数の一定性)">
                <p><InlineMath math="X, Y" /> をコンパクトリーマン面、<InlineMath math="f : X \to Y" /> を定数でない正則写像とする。和</p>
                <BlockMath math="\sum_{p \in f^{-1}(q)} e_p" />
                <p>は <InlineMath math="q \in Y" /> によらない正の整数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>一致の定理より <InlineMath math="f^{-1}(q)" /> は離散で、コンパクト性から有限集合 <InlineMath math="\{p_1, \ldots, p_k\}" /> である。各 <InlineMath math="p_j" /> に標準形のチャートの近傍 <InlineMath math="U_j" /> を互いに交わらないようにとる。<InlineMath math="\displaystyle f(X \setminus \bigcup_j U_j)" /> はコンパクトで <InlineMath math="q" /> を含まないから、<InlineMath math="q" /> の小さい近傍 <InlineMath math="V" /> の逆像は <InlineMath math="\displaystyle \bigcup_j U_j" /> に含まれる。<InlineMath math="q' \in V \setminus \{q\}" /> は、各 <InlineMath math="U_j" /> に <InlineMath math="z^{e_j} = w" /> の解である <InlineMath math="e_j" /> 個の逆像をもち、そこでの分岐指数は <InlineMath math="1" /> である。よって和は <InlineMath math="V" /> 上一定で、<InlineMath math="Y" /> の連結性から全体で一定である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定数を <InlineMath math="f" /> の<b>次数（degree）</b>といい、<InlineMath math="\deg f" /> と書きます。</p>

            <ContentBox type="corollary" title="Corollary 3.5-1 (零点と極の個数)">
                <p>コンパクトリーマン面上の定数でない有理型関数は、重複度を込めて同じ個数の零点と極をもつ。とくに、各値 <InlineMath math="c \in \hat{\mathbb{C}}" /> を同じ回数だけとる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f : X \to \hat{\mathbb{C}}" /> に Theorem 3.5-2 を適用する。零点の重複度と極の位数は、それぞれ <InlineMath math="0" /> と <InlineMath math="\infty" /> の上の分岐指数である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">とくに、次数 <InlineMath math="1" /> の有理型関数があれば <InlineMath math="X" /> は <InlineMath math="\hat{\mathbb{C}}" /> と双正則です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">次数は写像の大きさを測る整数でした。これと種数、そして分岐の量は自由には選べず、1本の等式で結ばれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン＝フルヴィッツの公式</h2>
            <p className="leading-relaxed">種数と次数と分岐の間には、次の関係があります。</p>

            <ContentBox type="theorem" title="Theorem 3.5-3 (リーマン＝フルヴィッツの公式)">
                <p><InlineMath math="f : X \to Y" /> を次数 <InlineMath math="n" /> のコンパクトリーマン面の間の正則写像、<InlineMath math="g_X, g_Y" /> を種数とする。このとき次が成り立つ。</p>
                <BlockMath math="2g_X - 2 = n(2g_Y - 2) + R_f" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>分岐値は有限個である。<InlineMath math="Y" /> の三角形分割を、分岐値がすべて頂点で、各三角形が十分小さいように細分する。分岐値を除くと <InlineMath math="f" /> は <InlineMath math="n" /> 重の被覆なので、各面と各辺の逆像は <InlineMath math="n" /> 個ずつになる。頂点 <InlineMath math="q" /> の逆像の個数は、Theorem 3.5-2 より</p>
                <BlockMath math="\#f^{-1}(q) = n - \sum_{p \in f^{-1}(q)} (e_p - 1)" />
                <p>である。これらは <InlineMath math="X" /> の三角形分割を与えるので</p>
                <BlockMath math="\chi(X) = n\,\chi(Y) - R_f" />
                <p>となる。Theorem 3.4-2 を代入すればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">右辺の <InlineMath math="R_f" /> は非負です。ここから、写像の存在に強い制約がかかります。</p>

            <ContentBox type="corollary" title="Corollary 3.5-2 (種数の単調性)">
                <p>定数でない正則写像 <InlineMath math="X \to Y" /> があれば</p>
                <BlockMath math="g_X \ge g_Y" />
                <p>である。とくに球面から種数 <InlineMath math="1" /> 以上の面への正則写像は定数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g_Y = 0" /> なら明らかである。<InlineMath math="g_Y \ge 1" /> なら <InlineMath math="2g_Y - 2 \ge 0" /> なので、Theorem 3.5-3 より <InlineMath math="2g_X - 2 \ge 2g_Y - 2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">公式は、代数曲線の種数を計算する実用的な道具でもあります。</p>

            <ContentBox type="example" title="Example 3.5-2 (超楕円曲線の種数)">
                <p>Example 3.3-3 の面で射影 <InlineMath math="z" /> は次数 <InlineMath math="2" /> の写像である。分岐点は <InlineMath math="w = 0" /> の <InlineMath math="2g+2" /> 点で <InlineMath math="e = 2" />、無限遠の2点は分岐しない。よって</p>
                <BlockMath math="2g_X - 2 = 2 \cdot (-2) + (2g+2)" />
                <p>より <InlineMath math="g_X = g" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">別の例として、フェルマー曲線の種数も計算できます。</p>

            <ContentBox type="example" title="Example 3.5-3 (フェルマー曲線)">
                <p><InlineMath math="x^d + y^d = 1" /> を無限遠点を加えてコンパクト化した面で、射影 <InlineMath math="x" /> は次数 <InlineMath math="d" /> である。<InlineMath math="x^d = 1" /> の <InlineMath math="d" /> 点で <InlineMath math="e = d" /> となり、無限遠は分岐しない。<InlineMath math="2g - 2 = -2d + d(d-1)" /> より <InlineMath math="g = (d-1)(d-2)/2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="パリティの条件">
                <p>公式の左辺と <InlineMath math="n(2g_Y - 2)" /> は偶数なので、総分岐数 <InlineMath math="R_f" /> は必ず偶数です。たとえば球面上の2重被覆の分岐値は偶数個でなければなりません。Example 3.3-4 で3次式の場合に無限遠点が分岐点になったのは、この帳尻を合わせるためです。</p>
            </ContentBox>
            <p className="leading-relaxed">正則写像は、局所的にはべき関数であり、大域的には次数という整数をもちます。この2つの見方をつなぐのが、分岐の情報です。</p>

            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>正則写像は局所的に <InlineMath math="w = z^m" /> の形である（Theorem 3.5-1）。</li>
                    <li>コンパクト面の間の写像は一定の次数をもつ（Theorem 3.5-2、Corollary 3.5-1）。</li>
                    <li><InlineMath math="2g_X - 2 = n(2g_Y - 2) + R_f" /> が成り立つ（Theorem 3.5-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
