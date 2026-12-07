import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function IntegralEquationsAndBoundaryValue() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">コンパクト作用素の理論は、積分方程式と微分方程式の境界値問題に直接使えます。微分作用素そのものは非有界ですが、その逆であるグリーン作用素はコンパクトになるので、固有関数展開が得られます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">第2種積分方程式</h2>
            <p className="leading-relaxed">未知関数が積分の外にも現れる方程式を扱います。</p>

            <ContentBox type="definition" title="Definition 9.7-1 (フレドホルム型積分方程式)">
                <p>核 <InlineMath math="k" />、与えられた関数 <InlineMath math="g" />、パラメータ <InlineMath math="\mu" /> に対し</p>
                <BlockMath math="u(s) - \mu\int_a^b k(s,t)u(t)\,dt = g(s)" />
                <p>を<b>第2種フレドホルム積分方程式</b>という。第1項 <InlineMath math="u(s)" /> のないものを第1種という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.7-1 (ノイマン級数で解ける場合)">
                <p><InlineMath math="k = 1" />、<InlineMath math="[a,b] = [0,1]" /> では <InlineMath math="\displaystyle u - \mu\int_0^1 u = g" /> である。<InlineMath math="|\mu| < 1" /> ならば反復 <InlineMath math="u = g + \mu\int g + \mu^2\int g + \cdots" /> が収束して <InlineMath math="u = g + \mu\int g/(1-\mu)" /> となる。この式は <InlineMath math="\mu \ne 1" /> のすべてで解を与える。</p>
            </ContentBox>
            <p className="leading-relaxed">一般の核については、前節までの理論をまとめると次のようになります。</p>

            <ContentBox type="theorem" title="Theorem 9.7-1 (積分方程式の可解性)">
                <p><InlineMath math="k \in L^2((a,b)^2)" /> とし、<InlineMath math="K" /> をその積分作用素とする。<InlineMath math="\mu \ne 0" /> に対し、次のいずれか一方が成り立つ。</p>
                <p>(1) すべての <InlineMath math="g \in L^2" /> に対し <InlineMath math="u - \mu Ku = g" /> はただ1つの解をもつ。</p>
                <p>(2) <InlineMath math="u - \mu Ku = 0" /> は <InlineMath math="0" /> でない解をもつ。このとき <InlineMath math="u - \mu Ku = g" /> が解をもつのは、<InlineMath math="g" /> が <InlineMath math="v - \overline{\mu}K^\ast v = 0" /> のすべての解 <InlineMath math="v" /> に直交するときに限る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 9.4-3 と Theorem 9.4-2 より <InlineMath math="K" /> はコンパクトである。<InlineMath math="S = I - \mu K" /> にフレドホルムの交代定理（Theorem 9.5-3）を適用し、ヒルベルト空間の随伴 <InlineMath math="S^\ast = I - \overline{\mu}K^\ast" /> で可解条件を書き直せばよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">核が自己共役の場合は、解を固有展開で書けます。</p>

            <ContentBox type="example" title="Example 9.7-2 (固有展開による解)">
                <p><InlineMath math="K = K^\ast" /> の固有値を <InlineMath math="\lambda_n" />、固有関数を <InlineMath math="e_n" /> とする。<InlineMath math="\mu\lambda_n \ne 1" /> ならば解は</p>
                <BlockMath math="u = g + \sum_n \frac{\mu\lambda_n}{1 - \mu\lambda_n}\langle g, e_n\rangle e_n" />
                <p>である。方程式を各固有方向に分けて解けばこの式を得る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">グリーン作用素</h2>
            <p className="leading-relaxed">次に境界値問題を考えます。<InlineMath math="q" /> を <InlineMath math="[0,1]" /> 上の非負の連続関数とし、問題</p>
            <BlockMath math="-u'' + qu = f, \quad u(0) = u(1) = 0" />
            <p className="leading-relaxed">を調べます。解を <InlineMath math="f" /> の積分で表すのがグリーン関数の方法です。以下では <InlineMath math="f \in L^2(0,1)" /> とし、解とは、<InlineMath math="u" /> と <InlineMath math="u'" /> が絶対連続で方程式がほとんど至る所で成り立つ関数のこととします。</p>

            <ContentBox type="theorem" title="Theorem 9.7-2 (グリーン関数)">
                <p><InlineMath math="v_0, v_1" /> を <InlineMath math="-v'' + qv = 0" /> の解で、<InlineMath math="v_0(0) = 0" />、<InlineMath math="v_0'(0) = 1" />、<InlineMath math="v_1(1) = 0" />、<InlineMath math="v_1'(1) = -1" /> を満たすものとする。<InlineMath math="W = v_0'v_1 - v_0v_1'" /> は正の定数で、次の <InlineMath math="G" /> を使うと、境界値問題のただ1つの解は</p>
                <BlockMath math="u(s) = \int_0^1 G(s,t)f(t)\,dt" />
                <p>である。</p>
                <BlockMath math="G(s,t) = \frac{v_0(\min(s,t))\,v_1(\max(s,t))}{W}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="W' = v_0''v_1 - v_0v_1'' = qv_0v_1 - v_0qv_1 = 0" /> なので <InlineMath math="W" /> は定数で、<InlineMath math="s = 0" /> で <InlineMath math="W = v_1(0)" /> である。<InlineMath math="v_1" /> は <InlineMath math="s = 1" /> から左へ進むと、<InlineMath math="q \ge 0" /> より凸で <InlineMath math="v_1 > 0" /> が保たれ、<InlineMath math="v_1(0) > 0" /> となる。<InlineMath math="u" /> を式で定めると</p>
                <BlockMath math="\begin{aligned} u(s) = \frac{1}{W}\Bigl(&v_1(s)\int_0^s v_0f \\ &+ v_0(s)\int_s^1 v_1f\Bigr) \end{aligned}" />
                <p>である。境界条件は直ちに確かめられる。1回微分すると積分の端点の項は打ち消し合い、もう1回微分すると <InlineMath math="-u'' + qu = f" /> を得る。一意性は、<InlineMath math="f = 0" /> の解 <InlineMath math="u" /> について <InlineMath math="\displaystyle \int_0^1(|u'|^2 + q|u|^2) = 0" />（部分積分）となることによる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="G" /> は連続で実対称な核です。したがって <InlineMath math="f \mapsto u" /> という<b>グリーン作用素</b> <InlineMath math="\mathcal{G}" /> は、<InlineMath math="L^2(0,1)" /> のコンパクトな自己共役作用素です。</p>

            <ContentBox type="example" title="Example 9.7-3 (q = 0 の場合)">
                <p><InlineMath math="q = 0" /> では <InlineMath math="v_0(s) = s" />、<InlineMath math="v_1(s) = 1 - s" />、<InlineMath math="W = 1" /> なので <InlineMath math="G(s,t) = \min(s,t)(1 - \max(s,t))" /> である。固有値は <InlineMath math="1/(n\pi)^2" />、固有関数は <InlineMath math="\sqrt{2}\sin n\pi t" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固有関数展開</h2>
            <p className="leading-relaxed">グリーン作用素のスペクトル定理を、微分作用素の言葉に翻訳します。</p>

            <ContentBox type="theorem" title="Theorem 9.7-3 (スツルム＝リウヴィル問題の固有展開)">
                <p>固有値問題 <InlineMath math="-u'' + qu = \lambda u" />、<InlineMath math="u(0) = u(1) = 0" /> の固有値は、正の数の列</p>
                <BlockMath math="\lambda_1 < \lambda_2 < \cdots \to \infty" />
                <p>で、対応する正規化した固有関数は <InlineMath math="L^2(0,1)" /> の完全正規直交系をなす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="u" /> が固有関数であることは <InlineMath math="\mathcal{G}u = u/\lambda" /> と同値である（<InlineMath math="\lambda = 0" /> は一意性により固有値でない）。<InlineMath math="\mathcal{G}" /> はコンパクトな自己共役作用素で、<InlineMath math="\mathcal{G}f = 0" /> ならば <InlineMath math="f = -0'' + q\cdot 0 = 0" /> なので単射である。Theorem 9.3-2 より、固有関数は完全正規直交系をなし、固有値 <InlineMath math="\nu_n = 1/\lambda_n \to 0" /> である。<InlineMath math="\lambda\|u\|^2 = \int(|u'|^2 + q|u|^2) > 0" /> より <InlineMath math="\lambda_n > 0" /> である。各固有空間は、<InlineMath math="u(0) = 0" /> を満たす2階方程式の解なので1次元であり、固有値は相異なる。固有空間が有限次元で固有値の数は可算無限なので <InlineMath math="\lambda_n \to \infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">固有関数展開を使うと、時間発展の問題も解けます。</p>

            <ContentBox type="example" title="Example 9.7-4 (熱方程式の解)">
                <p><InlineMath math="u_t = u_{xx}" />、<InlineMath math="u(0,t) = u(1,t) = 0" />、<InlineMath math="u(x,0) = f(x)" /> の解は、固有展開により</p>
                <BlockMath math="u = \sum_{n=1}^\infty e^{-n^2\pi^2t}\langle f, e_n\rangle e_n" />
                <p>（<InlineMath math="e_n = \sqrt{2}\sin n\pi x" />）と書ける。高い周波数の成分ほど速く減衰する。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="高次元の場合">
                <p>有界領域のディリクレ・ラプラシアンについても、逆作用素がコンパクトになることから固有関数の完全系が得られます。固有値の増え方は領域の体積で決まること（ワイルの法則）が知られており、「太鼓の形は音で聞き分けられるか」という問いにつながります。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.7 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>第2種積分方程式には、フレドホルムの交代定理が使える（Theorem 9.7-1）。</li>
                    <li>境界値問題の解は、グリーン関数を核とする積分作用素で表される（Theorem 9.7-2）。</li>
                    <li>グリーン作用素のスペクトル定理から、固有関数の完全性が従う（Theorem 9.7-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
