import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1, Fig5_2_2 } from '../figures/Figures';

export default function CanonicalEquations() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §5.1 でハミルトニアン <InlineMath math="H(x, u, p)" /> を定義しました。この節では、E-L 方程式が <InlineMath math="u" /> と <InlineMath math="p" /> についての対称な連立 1 階の方程式に書き換えられることを示します。これがハミルトンの正準方程式です。さらに、正準方程式に沿った量の変化を簡潔に表すポアソン括弧を導入し、エネルギー保存則を導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正準方程式の導出</h2>

            <p className="leading-relaxed">
                Proposition 5.1-1 の公式 <InlineMath math="H_p = u'" />、<InlineMath math="H_u = -F_u" /> を見ると、E-L 方程式 <InlineMath math="p' = F_u" /> はそのまま <InlineMath math="p' = -H_u" /> と書けそうです。これを定理の形にまとめます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (ハミルトンの正準方程式)">
                <p>Definition 5.1-2 の仮定のもとで考える。<InlineMath math="u \in C^2[a, b]" /> に対し <InlineMath math="p(x) = F_{u'}(x, u(x), u'(x))" /> とおく。このとき、<InlineMath math="u" /> が E-L 方程式 <InlineMath math="\frac{d}{dx}F_{u'} = F_u" /> を満たすことと、<InlineMath math="(u, p)" /> が連立 1 階の方程式</p>
                <BlockMath math="\begin{aligned} u' &= H_p(x, u, p), \\ p' &= -H_u(x, u, p) \end{aligned}" />
                <p>を満たすことは同値である。この方程式を<b>ハミルトンの正準方程式（Hamilton's canonical equations）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="p = F_{u'}(x, u, u')" /> は、<InlineMath math="\psi" /> が <InlineMath math="F_{u'}" /> の逆関数であることから <InlineMath math="u' = \psi(x, u, p)" /> と同値である。Proposition 5.1-1 から <InlineMath math="\psi = H_p" /> なので、第 1 式 <InlineMath math="u' = H_p" /> は <InlineMath math="p" /> の定義から常に成り立つ。</p>
                <p>また Proposition 5.1-1 から、<InlineMath math="u' = \psi(x, u, p)" /> のもとで <InlineMath math="H_u(x, u, p) = -F_u(x, u, u')" /> である。よって第 2 式 <InlineMath math="p' = -H_u" /> は</p>
                <BlockMath math="\frac{d}{dx}F_{u'}(x, u, u') = F_u(x, u, u')" />
                <p>すなわち E-L 方程式と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                正準方程式では、<InlineMath math="u" /> と <InlineMath math="p" /> がほぼ対等な役割を果たします。具体的な力学系で確かめます。
            </p>

            <ContentBox type="example" title="Example 5.2-1 (単振り子)">
                <p>長さ <InlineMath math="l" /> の糸につるした質量 <InlineMath math="m" /> の振り子の振れ角を <InlineMath math="u" /> とする。運動エネルギーは <InlineMath math="\frac{m}{2}l^2u'^2" />、位置エネルギーは <InlineMath math="mgl(1 - \cos u)" /> なので、<InlineMath math="p = ml^2u'" /> で</p>
                <BlockMath math="H = \frac{p^2}{2ml^2} + mgl(1 - \cos u)" />
                <p>である。正準方程式は</p>
                <BlockMath math="\begin{aligned} u' &= H_p = \frac{p}{ml^2}, \\ p' &= -H_u = -mgl\sin u \end{aligned}" />
                <p>で、第 1 式から <InlineMath math="p' = ml^2u''" /> を第 2 式に代入すると <InlineMath math="u'' = -(g/l)\sin u" /> が得られる。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>単振り子の相平面（<InlineMath math="m=l=g=1" />）。<InlineMath math="H=0.5,1.5" /> は往復、<InlineMath math="H=2" /> は分離線、<InlineMath math="H=3" /> は回転に対応する。</>}>
                <Fig5_2_1 />
            </Figure>

            <p className="leading-relaxed">もっとも簡単な例として、調和振動子を調べます。</p>

            <ContentBox type="example" title="Example 5.2-2 (調和振動子と相平面の円)">
                <p><InlineMath math="H = (p^2 + u^2)/2" /> の正準方程式は <InlineMath math="u' = p" />、<InlineMath math="p' = -u" /> である。その解は、定数 <InlineMath math="A \ge 0" />、<InlineMath math="x_0" /> を用いて</p>
                <BlockMath math="\begin{aligned} u &= A\cos(x - x_0), \\ p &= -A\sin(x - x_0) \end{aligned}" />
                <p>と書ける。<InlineMath math="u^2 + p^2 = A^2" /> なので、点 <InlineMath math="(u, p)" /> は半径 <InlineMath math="A = \sqrt{2H}" /> の円の上を時計回りに周期 <InlineMath math="2\pi" /> で回る。</p>
            </ContentBox>

            <Figure label="Figure 5.2-2" caption={<>調和振動子の相平面。<InlineMath math="A=0.5,1,1.5" /> の円を、時計回りに回る。</>}>
                <Fig5_2_2 />
            </Figure>

            <p className="leading-relaxed">
                Example 5.2-2 のように、正準方程式の解は <InlineMath math="(u, p)" /> 平面上の曲線として図示できます。この平面には固有の名前があります。
            </p>

            <ContentBox type="remark" title="相空間">
                <p>変数 <InlineMath math="(u, p)" /> の空間を<b>相空間（phase space）</b>といいます。正準方程式は相空間上のベクトル場 <InlineMath math="(H_p, -H_u)" /> の流れを定めます。2 階の方程式 <InlineMath math="u'' = f(u, u')" /> を <InlineMath math="(u, u')" /> の平面で調べる相平面解析（3-5 微分方程式II §3.1）を、運動量を座標に選んで一般の次元に広げた枠組みです。運動量を座標に選ぶと、流れが相空間の面積（体積）を保つというリウヴィルの定理が成り立ち、統計力学の基礎になります。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ポアソン括弧と保存量</h2>

            <p className="leading-relaxed">
                相空間上の関数 <InlineMath math="f(x, u, p)" /> が、正準方程式の解に沿ってどう変化するかを調べます。その変化率を表すのに便利な演算を導入します。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (ポアソン括弧)">
                <p><InlineMath math="C^1" /> 級関数 <InlineMath math="f(x, u, p)" />、<InlineMath math="g(x, u, p)" /> に対し</p>
                <BlockMath math="\{f, g\} = f_ug_p - f_pg_u" />
                <p>を <InlineMath math="f" /> と <InlineMath math="g" /> の<b>ポアソン括弧（Poisson bracket）</b>という。定義から <InlineMath math="\{g, f\} = -\{f, g\}" />、特に <InlineMath math="\{f, f\} = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-3 (基本的なポアソン括弧)">
                <p><InlineMath math="u_u = 1" />、<InlineMath math="u_p = 0" />、<InlineMath math="p_u = 0" />、<InlineMath math="p_p = 1" /> なので</p>
                <BlockMath math="\begin{aligned} \{u, p\} &= 1 \cdot 1 - 0 \cdot 0 = 1, \\ \{u, H\} &= H_p, \\ \{p, H\} &= -H_u \end{aligned}" />
                <p>である。したがって正準方程式は <InlineMath math="u' = \{u, H\}" />、<InlineMath math="p' = \{p, H\}" /> と、対称な形に書ける。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 5.2-3 の書き方は、<InlineMath math="u" /> と <InlineMath math="p" /> だけでなく一般の関数に広げられます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (時間発展の公式)">
                <p><InlineMath math="(u(x), p(x))" /> を正準方程式の解とし、<InlineMath math="f(x, u, p)" /> を <InlineMath math="C^1" /> 級関数とする。このとき</p>
                <BlockMath math="\frac{d}{dx}f(x, u(x), p(x)) = \{f, H\} + f_x" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>連鎖律と正準方程式から</p>
                <BlockMath math="\begin{aligned} \frac{d}{dx}f &= f_x + f_uu' + f_pp' \\ &= f_x + f_uH_p - f_pH_u \\ &= f_x + \{f, H\} \end{aligned}" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="f = H" /> とおくと、<InlineMath math="\{H, H\} = 0" /> なので、すぐに次の結論が得られます。
            </p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (エネルギー保存)">
                <p><InlineMath math="H" /> が <InlineMath math="x" /> を含まない（<InlineMath math="H_x = 0" />）とき、<InlineMath math="H(u(x), p(x))" /> は正準方程式の解に沿って一定である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.2-1 で <InlineMath math="f = H" /> とすると、<InlineMath math="\frac{d}{dx}H = \{H, H\} + H_x = 0 + 0 = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 5.1-1 から <InlineMath math="H_x = -F_x" /> なので、これは <InlineMath math="F" /> が <InlineMath math="x" /> を含まないときの保存則（ベルトラミの公式）と同じ内容です。エネルギー保存を使うと、運動方程式を解かずに振り子の振れ幅が求まります。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (振り子の最大振れ角)">
                <p>Example 5.2-1 で <InlineMath math="l = 1\,\mathrm{m}" />、<InlineMath math="g = 9.8\,\mathrm{m/s^2}" /> とし、最下点 <InlineMath math="u = 0" /> での角速度を <InlineMath math="u' = 2\,\mathrm{rad/s}" /> とする。最も振れた点では <InlineMath math="u' = 0" /> なので、<InlineMath math="H" /> の保存から</p>
                <BlockMath math="\frac{m}{2}l^2 \cdot 2^2 = mgl(1 - \cos u_{\max})" />
                <p>である。<InlineMath math="l = 1" /> を代入すると</p>
                <BlockMath math="\cos u_{\max} = 1 - \frac{2}{9.8} \approx 0.796" />
                <p>となり、<InlineMath math="u_{\max} \approx 0.650\,\mathrm{rad} \approx 37^\circ" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ポアソン括弧の形式は、量子力学で交換関係 <InlineMath math="[\hat{q}, \hat{p}] = i\hbar" /> に置き換わることでも知られています（正準量子化）。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>E-L 方程式は、正準方程式 <InlineMath math="u' = H_p" />、<InlineMath math="p' = -H_u" /> と同値である。</li>
                    <li><InlineMath math="(u, p)" /> の空間を相空間といい、解はその上の曲線として表される。</li>
                    <li>ポアソン括弧 <InlineMath math="\{f, g\} = f_ug_p - f_pg_u" /> を使うと、<InlineMath math="\frac{d}{dx}f = \{f, H\} + f_x" /> と書ける。</li>
                    <li><InlineMath math="H" /> が <InlineMath math="x" /> を含まなければ <InlineMath math="H" /> は保存量である（エネルギー保存）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
