import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function JordanDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ハーン分解は空間を分けるものでした。この節では、それを使って符号付き測度そのものを2つの正値測度の差に分解します（ジョルダン分解）。2つの測度は「別々の場所に住んでいる」という意味で互いに特異であり、その和として符号付き測度の「大きさ」を表す全変動測度が得られます。以下、<InlineMath math="(X, \mathcal{A})" /> を可測空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相互特異性とジョルダン分解</h2>

            <p className="leading-relaxed">
                まず、2つの測度が重なりなく分かれているという関係を定めます。
            </p>

            <ContentBox type="definition" title="Definition 7.2-1 (相互特異)">
                <p><InlineMath math="(X, \mathcal{A})" /> 上の2つの測度 <InlineMath math="\mu, \nu" /> が<b>相互特異（mutually singular）</b>であるとは、互いに素な <InlineMath math="A, B \in \mathcal{A}" /> で <InlineMath math="X = A \cup B" />、<InlineMath math="\mu(B) = 0" />、<InlineMath math="\nu(A) = 0" /> となるものが存在することをいい、<InlineMath math="\mu \perp \nu" /> と書く。このとき <InlineMath math="\mu" /> は <InlineMath math="A" /> に、<InlineMath math="\nu" /> は <InlineMath math="B" /> に<b>集中している</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-1 (相互特異の例)">
                <p>(1) <InlineMath math="\mathbb{R}" /> 上で <InlineMath math="\mu(E) = \lambda(E \cap [0, 1])" />、<InlineMath math="\nu(E) = \lambda(E \cap [2, 3])" /> とする。<InlineMath math="A = (-\infty, 2)" />、<InlineMath math="B = [2, \infty)" /> とすれば <InlineMath math="\mu(B) = 0" />、<InlineMath math="\nu(A) = 0" /> なので、<InlineMath math="\mu \perp \nu" /> である。</p>
                <p>(2) ルベーグ測度 <InlineMath math="\lambda" /> とディラック測度 <InlineMath math="\delta_0" /> について、<InlineMath math="A = \mathbb{R} \setminus \{0\}" />、<InlineMath math="B = \{0\}" /> とすれば <InlineMath math="\lambda(B) = 0" />、<InlineMath math="\delta_0(A) = 0" /> なので、<InlineMath math="\lambda \perp \delta_0" /> である。台が重なっていても、一方が零集合に集中していれば相互特異になる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ハーン分解 <InlineMath math="X = P \cup N" /> を使うと、符号付き測度を <InlineMath math="P" /> の上の部分と <InlineMath math="N" /> の上の部分に分けることができます。
            </p>

            <ContentBox type="theorem" title="Theorem 7.2-1 (ジョルダン分解定理)">
                <p>符号付き測度 <InlineMath math="\nu" /> について、相互特異な2つの測度 <InlineMath math="\nu^+, \nu^-" /> で</p>
                <BlockMath math="\nu = \nu^+ - \nu^-" />
                <p>となるものがただ一組存在する。<InlineMath math="\nu^+" /> を<b>正変動</b>、<InlineMath math="\nu^-" /> を<b>負変動</b>といい、この分解を<b>ジョルダン分解</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在を示す。ハーン分解（Theorem 7.1-1）<InlineMath math="X = P \cup N" /> をとり</p>
                <BlockMath math="\nu^+(E) = \nu(E \cap P), \quad \nu^-(E) = -\nu(E \cap N)" />
                <p>とおく。<InlineMath math="P" /> は正集合なので <InlineMath math="\nu^+ \ge 0" /> であり、<InlineMath math="\nu" /> の可算加法性から <InlineMath math="\nu^+" /> は測度である。<InlineMath math="\nu^-" /> も同様である。<InlineMath math="\nu^+(N) = 0" />、<InlineMath math="\nu^-(P) = 0" /> なので <InlineMath math="\nu^+ \perp \nu^-" /> であり、<InlineMath math="\nu(E) = \nu(E \cap P) + \nu(E \cap N) = \nu^+(E) - \nu^-(E)" /> である（<InlineMath math="\nu" /> は <InlineMath math="\pm\infty" /> の一方しかとらないので、右辺に <InlineMath math="\infty - \infty" /> は現れない）。</p>
                <p>一意性を示す。<InlineMath math="\nu = \mu^+ - \mu^-" /> を別の分解とし、<InlineMath math="X = A \cup B" />、<InlineMath math="\mu^+(B) = 0" />、<InlineMath math="\mu^-(A) = 0" /> とする。<InlineMath math="E \subset A" /> ならば <InlineMath math="\nu(E) = \mu^+(E) \ge 0" />、<InlineMath math="E \subset B" /> ならば <InlineMath math="\nu(E) = -\mu^-(E) \le 0" /> なので、<InlineMath math="(A, B)" /> もハーン分解である。Theorem 7.1-1 より <InlineMath math="A \triangle P" /> は <InlineMath math="\nu" />-零集合なので</p>
                <BlockMath math="\mu^+(E) = \mu^+(E \cap A) = \nu(E \cap A) = \nu(E \cap P) = \nu^+(E)" />
                <p>である。3つ目の等号は、<InlineMath math="E \cap A" /> と <InlineMath math="E \cap P" /> がどちらも <InlineMath math="E \cap A \cap P" /> と <InlineMath math="A \triangle P" /> の部分集合との和であることによる。同様に <InlineMath math="\mu^- = \nu^-" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                密度で与えられた符号付き測度では、ジョルダン分解は密度の正部分と負部分に対応します。
            </p>

            <ContentBox type="example" title="Example 7.2-2 (ジョルダン分解の計算)">
                <p><InlineMath math="\displaystyle \nu(E) = \int_E f \, d\mu" />（<InlineMath math="f \in L^1(\mu)" />）のハーン分解 <InlineMath math="P = \{f \ge 0\}" />、<InlineMath math="N = \{f < 0\}" />（Example 7.1-4）を使うと</p>
                <BlockMath math="\begin{aligned} \nu^+(E) &= \int_{E \cap P} f \, d\mu = \int_E f^+ \, d\mu, \\ \nu^-(E) &= -\int_{E \cap N} f \, d\mu = \int_E f^- \, d\mu \end{aligned}" />
                <p>である。Example 7.1-1 の <InlineMath math="f(x) = x" />（<InlineMath math="[-1, 2]" /> 上）では</p>
                <BlockMath math="\begin{aligned} \nu^+([-1, 2]) &= \int_0^2 x \, dx = 2, \\ \nu^-([-1, 2]) &= \int_{-1}^0 (-x) \, dx = \frac{1}{2} \end{aligned}" />
                <p>であり、<InlineMath math="\nu([-1, 2]) = 2 - 1/2 = 3/2" /> と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全変動測度</h2>

            <p className="leading-relaxed">
                ジョルダン分解の2つの測度を足し合わせると、打ち消し合いを無視した「符号付き測度の大きさ」が得られます。
            </p>

            <ContentBox type="definition" title="Definition 7.2-2 (全変動測度)">
                <p>符号付き測度 <InlineMath math="\nu" /> のジョルダン分解を <InlineMath math="\nu = \nu^+ - \nu^-" /> とするとき、測度</p>
                <BlockMath math="|\nu| = \nu^+ + \nu^-" />
                <p>を <InlineMath math="\nu" /> の<b>全変動測度（total variation measure）</b>といい、<InlineMath math="\|\nu\| = |\nu|(X)" /> を <InlineMath math="\nu" /> の<b>全変動</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.2-3 (全変動の計算)">
                <p><InlineMath math="\mathbb{R}" /> 上の <InlineMath math="\nu = \delta_0 - 2\delta_1" /> を考える。<InlineMath math="P = \mathbb{R} \setminus \{1\}" />、<InlineMath math="N = \{1\}" /> はハーン分解であり、<InlineMath math="\nu^+(E) = \nu(E \cap P) = \delta_0(E)" />、<InlineMath math="\nu^-(E) = -\nu(E \cap N) = 2\delta_1(E)" /> である。よって</p>
                <BlockMath math="|\nu| = \delta_0 + 2\delta_1, \quad \|\nu\| = 1 + 2 = 3" />
                <p>である。一方 <InlineMath math="\nu(\mathbb{R}) = 1 - 2 = -1" /> であり、<InlineMath math="|\nu(\mathbb{R})| = 1 < 3 = \|\nu\|" /> となる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                全変動測度は、ハーン分解を使わずに、集合を分割したときの値の絶対値の和として特徴づけられます。
            </p>

            <ContentBox type="proposition" title="Proposition 7.2-1 (全変動の特徴づけ)">
                <p>符号付き測度 <InlineMath math="\nu" /> と <InlineMath math="E \in \mathcal{A}" /> について</p>
                <BlockMath math="|\nu|(E) = \sup\Bigl\{\sum_{i=1}^n |\nu(E_i)|\Bigr\}" />
                <p>が成り立つ。上限は <InlineMath math="E" /> の互いに素な可測集合への有限分割 <InlineMath math="E = E_1 \cup \dots \cup E_n" /> 全体についてとる。特に <InlineMath math="|\nu(E)| \le |\nu|(E)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>任意の分割について</p>
                <BlockMath math="\begin{aligned} |\nu(E_i)| &= |\nu^+(E_i) - \nu^-(E_i)| \\ &\le \nu^+(E_i) + \nu^-(E_i) = |\nu|(E_i) \end{aligned}" />
                <p>なので、和をとって <InlineMath math="\displaystyle \sum_i |\nu(E_i)| \le |\nu|(E)" /> である。逆に、ハーン分解 <InlineMath math="(P, N)" /> による分割 <InlineMath math="E = (E \cap P) \cup (E \cap N)" /> では</p>
                <BlockMath math="|\nu(E \cap P)| + |\nu(E \cap N)| = \nu^+(E) + \nu^-(E) = |\nu|(E)" />
                <p>となり、上限が達成される。分割 <InlineMath math="E = E" /> を考えれば <InlineMath math="|\nu(E)| \le |\nu|(E)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                上限を達成する分割を、具体例で確かめます。
            </p>

            <ContentBox type="example" title="Example 7.2-4 (上限の達成)">
                <p><InlineMath math="\displaystyle \nu(E) = \int_E x \, dx" />（<InlineMath math="[-1, 2]" /> 上）を考える。分割 <InlineMath math="[-1, 0)" />、<InlineMath math="[0, 2]" /> による和は</p>
                <BlockMath math="|\nu([-1, 0))| + |\nu([0, 2])| = \frac{1}{2} + 2 = \frac{5}{2}" />
                <p>であり、Example 7.2-2 より <InlineMath math="|\nu|([-1, 2]) = 2 + 1/2 = 5/2" /> に等しい。一方、分割 <InlineMath math="[-1, 1]" />、<InlineMath math="(1, 2]" /> では和は <InlineMath math="0 + 3/2 = 3/2" /> であり、負の部分と正の部分が打ち消し合う分だけ小さくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                測度のジョルダン分解は、§6.1 の関数のジョルダン分解と対応しています。
            </p>

            <ContentBox type="remark" title="関数の全変動との対応">
                <p><InlineMath math="F" /> を <InlineMath math="[a, b]" /> 上の右連続な有界変動関数とすると、<InlineMath math="\nu((x, y]) = F(y) - F(x)" /> をみたす有限な符号付き測度 <InlineMath math="\nu" />（ルベーグ＝スティルチェス測度）が定まります。このとき、関数のジョルダン分解（Theorem 6.1-1）で得られる単調関数 <InlineMath math="V_a^x(F)" /> は測度 <InlineMath math="|\nu|" /> の分布関数 <InlineMath math="|\nu|((a, x])" /> に、関数の全変動 <InlineMath math="V_a^b(F)" /> は測度の全変動 <InlineMath math="\|\nu\|" /> に対応します。Proposition 7.2-1 の「分割についての上限」は、Definition 6.1-1 の「分割についての上限」の測度版です。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「ジョルダン分解」の内容を、次にまとめます。続く §7.3 では「ラドン＝ニコディムの定理」に進みます。
            </p>

            <ContentBox type="note" title="§7.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>空間を2つに分けて、一方の測度が一方の部分の上で <InlineMath math="0" /> になるとき、2つの測度は相互特異であるという。</li>
                    <li>符号付き測度は、相互特異な2つの測度の差 <InlineMath math="\nu = \nu^+ - \nu^-" /> にただ一通りに分解される（ジョルダン分解定理）。</li>
                    <li>全変動測度 <InlineMath math="|\nu| = \nu^+ + \nu^-" /> は、有限分割についての <InlineMath math="\sum |\nu(E_i)|" /> の上限に等しい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
