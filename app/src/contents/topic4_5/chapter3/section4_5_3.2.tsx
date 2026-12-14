import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_2_1 } from '../figures/Figures';

export default function EpigraphAndLowerSemicontinuity() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">関数の凸性は、グラフより上の部分の集合の凸性に翻訳できます。すると第1章と第2章の集合の理論が、そのまま関数に使えます。ここから、関数は値 <InlineMath math="+\infty" /> もとれることにします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">関数のグラフより上の部分を集合とみると、関数の性質は集合の形として目に見えるようになります。凸性は集合が膨らんでいること、下半連続性は集合が閉じていることに対応します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">エピグラフ</h2>
            <p className="leading-relaxed">「定義されない点」を値 <InlineMath math="+\infty" /> で表すと、すべての関数を <InlineMath math="\mathbb{R}^n" /> 全体で扱えます。</p>

            <ContentBox type="definition" title="Definition 3.2-1 (エピグラフ)">
                <p><InlineMath math="f : \mathbb{R}^n \to (-\infty, +\infty]" /> に対し</p>
                <BlockMath math="\mathrm{epi}\,f = \{(x, t) \in \mathbb{R}^{n+1} \mid f(x) \le t\}" />
                <p>を <InlineMath math="f" /> の<b>エピグラフ（epigraph）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (定義域をもつ関数)">
                <p><InlineMath math="x > 0" /> で <InlineMath math="f(x) = 1/x" />、<InlineMath math="x \le 0" /> で <InlineMath math="f(x) = +\infty" /> とする。<InlineMath math="\mathrm{epi}\,f" /> は第1象限の双曲線の上側で、凸な閉集合である。</p>
            </ContentBox>

            <Figure label="Figure 3.2-1" caption={<><InlineMath math="\mathrm{epi}\,f" /> の例。</>}>
                <Fig3_2_1 />
            </Figure>
            <p className="leading-relaxed">凸関数の定義を、この集合の言葉で言い換えられることを確かめます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (エピグラフによる特徴づけ)">
                <p><InlineMath math="C" /> を凸集合、<InlineMath math="f : C \to \mathbb{R}" /> とし、<InlineMath math="C" /> の外で <InlineMath math="f = +\infty" /> とする。<InlineMath math="f" /> が <InlineMath math="C" /> 上で凸であることと、<InlineMath math="\mathrm{epi}\,f" /> が凸集合であることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f" /> が凸で <InlineMath math="(x, s), (y, r) \in \mathrm{epi}\,f" /> ならば、<InlineMath math="f((1-t)x + ty) \le (1-t)f(x) + tf(y) \le (1-t)s + tr" /> である。逆に <InlineMath math="\mathrm{epi}\,f" /> が凸ならば、<InlineMath math="(x, f(x))" /> と <InlineMath math="(y, f(y))" /> を結ぶ線分がエピグラフに含まれることが、定義の不等式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">そこで以下では、<InlineMath math="f : \mathbb{R}^n \to (-\infty, +\infty]" /> はエピグラフが凸のとき凸関数と呼びます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">値に <InlineMath math="+\infty" /> を許すと、定義域の違う関数どうしも同じ空間の関数として扱えます。和をとれば定義域は自動的に共通部分になり、条件の書き分けが減ります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">下半連続性</h2>
            <p className="leading-relaxed">最小値の存在を考えるには、連続性より弱い条件がちょうどよく働きます。値が「下に跳ぶ」ことは許し、「上に跳ぶ」ことだけを許さない条件です。</p>

            <ContentBox type="definition" title="Definition 3.2-2 (下半連続性)">
                <p><InlineMath math="f : \mathbb{R}^n \to [-\infty, +\infty]" /> が、任意の <InlineMath math="x" /> と <InlineMath math="x_k \to x" /> に対し</p>
                <BlockMath math="f(x) \le \liminf_{k\to\infty} f(x_k)" />
                <p>を満たすとき、<InlineMath math="f" /> は<b>下半連続（lower semicontinuous、lsc）</b>であるという。<InlineMath math="-f" /> が下半連続のとき、上半連続（upper semicontinuous、usc）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (段差のある関数)">
                <p><InlineMath math="x \le 0" /> で <InlineMath math="0" />、<InlineMath math="x > 0" /> で <InlineMath math="1" /> の関数は下半連続である。<InlineMath math="x < 0" /> で <InlineMath math="0" />、<InlineMath math="x \ge 0" /> で <InlineMath math="1" /> の関数は、<InlineMath math="x_k = -1/k" /> で不等式が破れるので下半連続でない。</p>
            </ContentBox>
            <p className="leading-relaxed">下半連続性は、集合が閉じていることと同じです。</p>

            <ContentBox type="theorem" title="Theorem 3.2-2 (下半連続性の特徴づけ)">
                <p><InlineMath math="f : \mathbb{R}^n \to (-\infty, +\infty]" /> に対し、次は同値である。</p>
                <p>(1) <InlineMath math="f" /> は下半連続である。</p>
                <p>(2) <InlineMath math="\mathrm{epi}\,f" /> は閉集合である。</p>
                <p>(3) すべての <InlineMath math="\alpha \in \mathbb{R}" /> で、レベル集合 <InlineMath math="\{f \le \alpha\}" /> は閉集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)<InlineMath math="\Rightarrow" />(2): <InlineMath math="(x_k, t_k) \in \mathrm{epi}\,f" /> が <InlineMath math="(x, t)" /> に収束すれば、<InlineMath math="\displaystyle f(x) \le \liminf f(x_k) \le \lim t_k = t" /> である。</p>
                <p>(2)<InlineMath math="\Rightarrow" />(3): <InlineMath math="x_k \to x" />、<InlineMath math="f(x_k) \le \alpha" /> ならば <InlineMath math="(x_k, \alpha) \in \mathrm{epi}\,f" /> の極限が <InlineMath math="(x, \alpha)" /> なので、<InlineMath math="f(x) \le \alpha" /> である。</p>
                <p>(3)<InlineMath math="\Rightarrow" />(1): <InlineMath math="\displaystyle \alpha > \liminf f(x_k)" /> とすると、無限個の <InlineMath math="k" /> で <InlineMath math="f(x_k) \le \alpha" /> となるので、<InlineMath math="f(x) \le \alpha" /> である。<InlineMath math="\alpha" /> は任意なので不等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">集合の演算に対応して、次の安定性が得られます。</p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (上限の安定性)">
                <p>下半連続な凸関数の任意の族 <InlineMath math="f_i" /> に対し、<InlineMath math="\displaystyle f(x) = \sup_i f_i(x)" /> は下半連続な凸関数である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \mathrm{epi}\,f = \bigcap_i \mathrm{epi}\,f_i" /> である。閉凸集合の共通部分は閉凸である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">下半連続性は、最小化の問題に必要な最低限の連続性です。下限に近づく点列の極限で、値がその下限を超えないことを保証します。上限の安定性は、多くの関数が下半連続になる理由を説明します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">最小値の存在</h2>
            <p className="leading-relaxed">下半連続性があれば、最大値・最小値の定理の半分が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 3.2-3 (ワイエルシュトラスの定理)">
                <p><InlineMath math="f : \mathbb{R}^n \to (-\infty, +\infty]" /> は下半連続で、恒等的に <InlineMath math="+\infty" /> ではないとする。<InlineMath math="\|x\| \to \infty" /> で <InlineMath math="f(x) \to +\infty" /> ならば、<InlineMath math="f" /> は最小値をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f(x_0) < \infty" /> となる <InlineMath math="x_0" /> をとる。レベル集合 <InlineMath math="L = \{f \le f(x_0)\}" /> は、Theorem 3.2-2 より閉で、仮定より有界である。下限 <InlineMath math="m = \inf f" /> に対し <InlineMath math="f(x_k) \to m" /> となる <InlineMath math="x_k \in L" /> をとり、収束する部分列の極限を <InlineMath math="\bar{x}" /> とすると、<InlineMath math="\displaystyle f(\bar{x}) \le \liminf f(x_k) = m" /> である。とくに <InlineMath math="m > -\infty" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed"><InlineMath math="\|x\| \to \infty" /> で <InlineMath math="f(x) \to \infty" /> という性質を<b>強圧的（coercive）</b>といいます。コンパクト集合上の下半連続関数も、集合の外で <InlineMath math="+\infty" /> とすれば、この定理の対象になります。</p>

            <ContentBox type="remark" title="上限はよい性質を保つが下限は保たない">
                <p>凸関数の上限は凸ですが、下限は一般に凸ではありません。<InlineMath math="\min\{x^2, (x-2)^2\}" /> は2つの谷をもちます。ただし、2変数の凸関数を片方の変数について下限をとる操作は凸性を保ちます。これは次節で扱います。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>エピグラフは、グラフより上の点の集合である（Definition 3.2-1）。</li>
                    <li>凸性はエピグラフの凸性と同値である（Theorem 3.2-1）。</li>
                    <li>下半連続性は、エピグラフやレベル集合の閉性と同値である（Theorem 3.2-2）。</li>
                    <li>下半連続で強圧的な関数は最小値をもつ（Theorem 3.2-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
