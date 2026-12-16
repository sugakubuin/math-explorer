import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NonNegativeIntegral() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                非負値可測関数は、単関数で下から近似できます（Theorem 2.3-1）。そこで、非負値可測関数の積分を「下から近似する単関数の積分の上限」として定義します。この節では定義と基本性質を述べ、最後に、リーマン積分可能な関数ではこの積分がリーマン積分と一致することを示します。以下、<InlineMath math="(X, \mathcal{A}, \mu)" /> を測度空間とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非負値可測関数の積分の定義</h2>

            <p className="leading-relaxed">
                値 <InlineMath math="\infty" /> も許した非負値可測関数を考えます。積分の値も <InlineMath math="\infty" /> になりえます。
            </p>

            <ContentBox type="definition" title="Definition 3.2-1 (非負値可測関数の積分)">
                <p><InlineMath math="f: X \to [0, \infty]" /> を可測関数とする。</p>
                <BlockMath math="\int_X f \, d\mu = \sup \Bigl\{\int_X s \, d\mu \Bigm| s \text{ は単関数}, \ 0 \le s \le f\Bigr\}" />
                <p>を <InlineMath math="f" /> の<b>ルベーグ積分（Lebesgue integral）</b>という。値は <InlineMath math="[0, \infty]" /> に属する。可測集合 <InlineMath math="E" /> 上の積分を <InlineMath math="\displaystyle \int_E f \, d\mu = \int_X f \mathbf{1}_E \, d\mu" /> で定める。<InlineMath math="\mu = \lambda" /> のときは <InlineMath math="\int f(x) \, dx" /> とも書く。</p>
                <p><InlineMath math="f" /> 自身が単関数のときは、<InlineMath math="0 \le s \le f" /> となる単関数 <InlineMath math="s" /> について <InlineMath math="\int s \le \int f" />（Proposition 3.1-1 (3)）であり、<InlineMath math="s = f" /> もとれるので、この定義は Definition 3.1-1 と一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (ディリクレ関数のルベーグ積分)">
                <p><InlineMath math="[0, 1]" /> 上の <InlineMath math="\mathbf{1}_{\mathbb{Q}}" /> は、どの小区間にも有理数と無理数が含まれるので、下和はつねに <InlineMath math="0" />、上和はつねに <InlineMath math="1" /> であり、リーマン積分可能でない。一方、<InlineMath math="\mathbf{1}_{\mathbb{Q} \cap [0, 1]}" /> は単関数なので</p>
                <BlockMath math="\int_{[0, 1]} \mathbf{1}_{\mathbb{Q}} \, d\lambda = \lambda(\mathbb{Q} \cap [0, 1]) = 0" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-2 (数え上げ測度での積分)">
                <p><InlineMath math="\mathbb{N}" /> 上の数え上げ測度 <InlineMath math="\#" /> と非負数列 <InlineMath math="f(n) = a_n" /> を考える。</p>
                <p>(下からの評価) <InlineMath math="\displaystyle s_N = \sum_{n \le N} a_n \mathbf{1}_{\{n\}}" /> は <InlineMath math="0 \le s_N \le f" /> を満たす単関数で、<InlineMath math="\displaystyle \int s_N = \sum_{n \le N} a_n" /> なので、<InlineMath math="\displaystyle \int f \, d\# \ge \sum_{n=1}^\infty a_n" /> である。</p>
                <p>(上からの評価) <InlineMath math="0 \le s \le f" /> を満たす単関数 <InlineMath math="\displaystyle s = \sum_i b_i \mathbf{1}_{B_i}" />（標準形）について、<InlineMath math="\displaystyle b_i \#(B_i) = \sum_{n \in B_i} s(n)" /> なので、非負項の和の順序を入れ替えて <InlineMath math="\displaystyle \int s = \sum_n s(n) \le \sum_n a_n" /> である。</p>
                <p>よって <InlineMath math="\displaystyle \int f \, d\# = \sum_{n=1}^\infty a_n" /> であり、級数は数え上げ測度に関する積分にほかならない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基本的性質</h2>

            <p className="leading-relaxed">
                上限による定義から、単調性と零集合についての性質がすぐに従います。積分の加法性は、§3.3 の単調収束定理を使って示します。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-1 (単調性と零集合)">
                <p><InlineMath math="f, g: X \to [0, \infty]" /> を可測関数、<InlineMath math="E, F \in \mathcal{A}" /> とする。</p>
                <p>(1) <InlineMath math="f \le g" /> ならば <InlineMath math="\int f \, d\mu \le \int g \, d\mu" /> である。</p>
                <p>(2) <InlineMath math="E \subset F" /> ならば <InlineMath math="\displaystyle \int_E f \, d\mu \le \int_F f \, d\mu" /> である。</p>
                <p>(3) <InlineMath math="\mu(E) = 0" /> ならば <InlineMath math="\displaystyle \int_E f \, d\mu = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="0 \le s \le f" /> を満たす単関数は <InlineMath math="0 \le s \le g" /> も満たすので、<InlineMath math="g" /> の上限をとる範囲の方が広い。</p>
                <p>(2) <InlineMath math="f \mathbf{1}_E \le f \mathbf{1}_F" /> に (1) を適用する。</p>
                <p>(3) <InlineMath math="0 \le s \le f \mathbf{1}_E" /> を満たす単関数 <InlineMath math="s" /> は <InlineMath math="E" /> の外で <InlineMath math="0" /> である。<InlineMath math="s" /> の最大値を <InlineMath math="M < \infty" /> とすると <InlineMath math="s \le M \mathbf{1}_E" /> なので、Proposition 3.1-1 より <InlineMath math="\int s \le M\mu(E) = 0" /> である。上限をとって <InlineMath math="\displaystyle \int_E f = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                (3) により、零集合の上では関数が <InlineMath math="\infty" /> をとっても積分に影響しません。
            </p>

            <ContentBox type="example" title="Example 3.2-3 (零集合上の積分)">
                <p><InlineMath math="f" /> を、<InlineMath math="x \in \mathbb{Q}" /> のとき <InlineMath math="f(x) = \infty" />、それ以外で <InlineMath math="0" /> とする関数とする。<InlineMath math="f = \infty \cdot \mathbf{1}_{\mathbb{Q}}" /> は可測で、<InlineMath math="f = f \mathbf{1}_{\mathbb{Q}}" /> かつ <InlineMath math="\lambda(\mathbb{Q}) = 0" /> なので、Proposition 3.2-1 (3) より</p>
                <BlockMath math="\int_{\mathbb{R}} f \, d\lambda = \int_{\mathbb{Q}} f \, d\lambda = 0" />
                <p>である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                積分の値から、関数が大きな値をとる集合の大きさを評価できます。確率論でも頻繁に使われる基本的な不等式です。
            </p>

            <ContentBox type="proposition" title="Proposition 3.2-2 (マルコフの不等式)">
                <p><InlineMath math="f: X \to [0, \infty]" /> を可測関数、<InlineMath math="a > 0" /> とすると、次が成り立つ。</p>
                <BlockMath math="\mu(\{f \ge a\}) \le \frac{1}{a} \int_X f \, d\mu" />
                <p>この不等式は<b>チェビシェフの不等式</b>とも呼ばれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="s = a \mathbf{1}_{\{f \ge a\}}" /> は単関数で <InlineMath math="0 \le s \le f" /> を満たす。積分の定義（Definition 3.2-1）より <InlineMath math="a\mu(\{f \ge a\}) = \int s \le \int f" /> であり、両辺を <InlineMath math="a" /> で割ればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                評価がどの程度よいかを、具体的な単関数で確かめます。
            </p>

            <ContentBox type="example" title="Example 3.2-4 (マルコフの不等式の評価)">
                <p><InlineMath math="[0, 1]" /> 上で <InlineMath math="f = 2 \cdot \mathbf{1}_{[0, 1/2]} + \mathbf{1}_{(1/2, 1]}" /> とする。<InlineMath math="\int f \, d\lambda = 2 \cdot \frac{1}{2} + 1 \cdot \frac{1}{2} = \frac{3}{2}" /> なので、マルコフの不等式より</p>
                <BlockMath math="\lambda(\{f \ge 2\}) \le \frac{1}{2} \cdot \frac{3}{2} = \frac{3}{4}" />
                <p>である。実際は <InlineMath math="\{f \ge 2\} = [0, 1/2]" /> で測度は <InlineMath math="1/2" /> であり、不等式は成り立つが等号ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                マルコフの不等式から、「積分が <InlineMath math="0" />」と「ほとんど至るところ <InlineMath math="0" />」の同値性が導かれます。
            </p>

            <ContentBox type="corollary" title={<span>Corollary 3.2-1 (積分 <InlineMath math="0" /> と a.e. の関係)</span>}>
                <p><InlineMath math="f: X \to [0, \infty]" /> を可測関数とする。</p>
                <p>(1) <InlineMath math="\int f \, d\mu = 0" /> であることと、<InlineMath math="f = 0" /> a.e. であることは同値である。</p>
                <p>(2) <InlineMath math="\int f \, d\mu < \infty" /> ならば、<InlineMath math="f < \infty" /> a.e. である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\int f = 0" /> とする。マルコフの不等式より <InlineMath math="\mu(\{f \ge 1/n\}) \le n \int f = 0" /> であり、</p>
                <BlockMath math="\mu(\{f > 0\}) = \mu\Bigl(\bigcup_{n=1}^\infty \{f \ge 1/n\}\Bigr) \le \sum_{n=1}^\infty 0 = 0" />
                <p>なので <InlineMath math="f = 0" /> a.e. である。逆に <InlineMath math="E = \{f > 0\}" /> が零集合ならば、<InlineMath math="f = f \mathbf{1}_E" /> と Proposition 3.2-1 (3) より <InlineMath math="\displaystyle \int f = \int_E f = 0" /> である。</p>
                <p>(2) すべての <InlineMath math="n" /> について <InlineMath math="\mu(\{f = \infty\}) \le \mu(\{f \ge n\}) \le \frac{1}{n}\int f" /> であり、右辺は <InlineMath math="n \to \infty" /> で <InlineMath math="0" /> に収束する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                逆に、正の測度の集合上で正の値をとる関数は、正の積分をもちます。
            </p>

            <ContentBox type="example" title="Example 3.2-5 (正の積分をもつ関数)">
                <p><InlineMath math="f = \mathbf{1}_{[0, 1/2]}" /> は単関数で <InlineMath math="\int f \, d\lambda = 1/2 > 0" /> である。Corollary 3.2-1 (1) より、<InlineMath math="f = 0" /> a.e. ではない。実際 <InlineMath math="\{f > 0\} = [0, 1/2]" /> の測度は <InlineMath math="1/2" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">リーマン積分との関係</h2>

            <p className="leading-relaxed">
                ルベーグ積分はリーマン積分を拡張したものです。リーマン積分可能な関数については、2つの積分は同じ値を与えます。そのため、具体的な積分の計算には、微分積分学の基本定理などリーマン積分の手法がそのまま使えます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.2-1 (リーマン積分との一致)">
                <p><InlineMath math="f: [a, b] \to [0, \infty)" /> を有界閉区間上でリーマン積分可能な関数とする。このとき <InlineMath math="f" /> はルベーグ可測であり、</p>
                <BlockMath math="\int_{[a, b]} f \, d\lambda = \int_a^b f(x) \, dx" />
                <p>が成り立つ（右辺はリーマン積分）。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="[a, b]" /> を <InlineMath math="2^n" /> 等分する分割 <InlineMath math="P_n" /> をとる。<InlineMath math="P_{n+1}" /> は <InlineMath math="P_n" /> の細分である。<InlineMath math="P_n" /> の小区間を <InlineMath math="I_{n,i} = [x_{i-1}, x_i]" /> とし、<InlineMath math="\displaystyle m_{n,i} = \inf_{I_{n,i}} f" />、<InlineMath math="\displaystyle M_{n,i} = \sup_{I_{n,i}} f" /> とおく。</p>
                <p>関数 <InlineMath math="\varphi_n" />、<InlineMath math="\psi_n" /> を、各開区間 <InlineMath math="(x_{i-1}, x_i)" /> 上でそれぞれ <InlineMath math="m_{n,i}" />、<InlineMath math="M_{n,i}" /> とし、分点 <InlineMath math="x_i" /> では <InlineMath math="f(x_i)" /> とする（<InlineMath math="[a, b]" /> の外では <InlineMath math="0" />）。これらは単関数で、<InlineMath math="\varphi_n \le f \le \psi_n" /> である。細分では下限が増え上限が減るので、<InlineMath math="\varphi_n" /> は増加し <InlineMath math="\psi_n" /> は減少する。分点は有限個で測度 <InlineMath math="0" /> なので、積分は下和 <InlineMath math="L_n" /> と上和 <InlineMath math="U_n" /> に等しい。</p>
                <BlockMath math="\begin{aligned} \int \varphi_n \, d\lambda &= \sum_i m_{n,i} (x_i - x_{i-1}) = L_n, \\ \int \psi_n \, d\lambda &= \sum_i M_{n,i} (x_i - x_{i-1}) = U_n \end{aligned}" />
                <p><InlineMath math="f" /> はリーマン積分可能なので、分割の幅が <InlineMath math="0" /> に近づくとき <InlineMath math="L_n" /> と <InlineMath math="U_n" /> はリーマン積分 <InlineMath math="R" /> に収束する（ダルブーの定理）。</p>
                <p><b>可測性</b>：<InlineMath math="\varphi = \lim \varphi_n" />、<InlineMath math="\psi = \lim \psi_n" /> はボレル可測で（Theorem 2.2-1）、<InlineMath math="\varphi \le f \le \psi" /> である。すべての <InlineMath math="n" /> で <InlineMath math="0 \le \psi - \varphi \le \psi_n - \varphi_n" /> なので、Proposition 3.2-1 (1) と Proposition 3.1-1 より</p>
                <BlockMath math="\int (\psi - \varphi) \, d\lambda \le \int (\psi_n - \varphi_n) \, d\lambda = U_n - L_n \to 0" />
                <p>である。Corollary 3.2-1 (1) より <InlineMath math="\psi = \varphi" /> a.e. であり、<InlineMath math="\varphi \le f \le \psi" /> から <InlineMath math="f = \varphi" /> a.e. である。<InlineMath math="(\mathbb{R}, \mathcal{L}, \lambda)" /> は完備なので、Proposition 2.2-3 より <InlineMath math="f" /> はルベーグ可測である。</p>
                <p><b>積分の一致</b>：<InlineMath math="\varphi_n \le f \le \psi_n" /> と Proposition 3.2-1 (1) より <InlineMath math="\displaystyle L_n \le \int_{[a, b]} f \, d\lambda \le U_n" /> であり、<InlineMath math="n \to \infty" /> として <InlineMath math="\displaystyle \int_{[a, b]} f \, d\lambda = R" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                この定理により、ルベーグ積分の値をリーマン積分で計算できます。マルコフの不等式とも組み合わせてみます。
            </p>

            <ContentBox type="example" title="Example 3.2-6 (積分の計算)">
                <p><InlineMath math="f(x) = x^2" /> は <InlineMath math="[0, 1]" /> 上で連続なのでリーマン積分可能であり、Theorem 3.2-1 より</p>
                <BlockMath math="\int_{[0, 1]} x^2 \, d\lambda = \int_0^1 x^2 \, dx = \frac{1}{3}" />
                <p>である。マルコフの不等式からは <InlineMath math="\lambda(\{x \in [0, 1] \mid x^2 \ge 1/2\}) \le 2 \cdot \frac{1}{3} = \frac{2}{3}" /> が得られる。実際の値は <InlineMath math="\lambda([1/\sqrt{2}, 1]) = 1 - 1/\sqrt{2} \approx 0.29" /> であり、評価は正しいが粗い。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、2つの積分の定義の違いを振り返っておきます。
            </p>

            <ContentBox type="remark" title="リーマン積分との定義の違い">
                <p>リーマン積分は「分割を細かくしたときの上和と下和の極限」として定義され、上からの近似と下からの近似が一致することを要求します。ルベーグ積分は「下から近似する単関数の積分の上限」だけで定義され、上からの近似は使いません。このため、ディリクレ関数のように上和と下和が一致しない関数でも積分が定まります。可測性の仮定が、下からの近似だけで十分な理由を保証しています。</p>
            </ContentBox>


            <p className="leading-relaxed">
                この節で扱った「非負値可測関数の積分」の内容を、次にまとめます。続く §3.3 では「単調収束定理（MCT）」に進みます。
            </p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非負値可測関数の積分を、<InlineMath math="0 \le s \le f" /> を満たす単関数の積分の上限として定める。</li>
                    <li>積分は単調であり、零集合上の積分は <InlineMath math="0" /> である。</li>
                    <li>マルコフの不等式 <InlineMath math="\mu(\{f \ge a\}) \le \frac{1}{a}\int f" /> が成り立つ。これから、<InlineMath math="\int f = 0" /> と <InlineMath math="f = 0" /> a.e. の同値性が従う。</li>
                    <li>リーマン積分可能な非負値関数はルベーグ可測で、2つの積分は一致する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
