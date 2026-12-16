import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Isomorphisms() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                §1.2 や §2.2 で、見かけの異なる群が同じ構造をもつ例をいくつも見てきました。<InlineMath math="\mu_4" /> と <InlineMath math="\mathbb{Z}/4\mathbb{Z}" />、巡回群と <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> などです。本節では、この「同じ構造」を全単射な準同型として定式化し、同型と呼びます。同型の判定法、巡回群の分類、そして任意の群が置換群として実現できるというケーリーの定理を学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同型写像と同型</h2>

            <p>
                全単射な準同型は、二つの群の元を 1 対 1 に対応させ、しかも演算も対応させる写像です。このとき二つの群は、元の名前が違うだけで、群として区別できません。
            </p>

            <ContentBox type="definition" title="Definition 5.3-1 (同型写像と同型)">
                <p>全単射な準同型 <InlineMath math="f : G \to G'" /> を<b>同型写像（isomorphism）</b>という。<InlineMath math="G" /> から <InlineMath math="G'" /> への同型写像が存在するとき、<InlineMath math="G" /> と <InlineMath math="G'" /> は<b>同型（isomorphic）</b>であるといい、</p>
                <BlockMath math="G \cong G'" />
                <p className="mt-2">と書く。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 5.3-1 (同型の例)">
                <p>(1) <InlineMath math="\exp : (\mathbb{R}, +) \to (\mathbb{R}_{>0}, \times)" /> は準同型で、逆写像 <InlineMath math="\log" /> をもつので全単射である。よって <InlineMath math="(\mathbb{R}, +) \cong (\mathbb{R}_{>0}, \times)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="f : \mathbb{Z}/n\mathbb{Z} \to \mu_n" />、<InlineMath math="f(\overline{k}) = e^{2\pi ik/n}" /> を考える。<InlineMath math="k \equiv l \pmod{n}" /> なら <InlineMath math="e^{2\pi i(k - l)/n} = 1" /> なので、<InlineMath math="f" /> は代表の選び方によらず定まる（well-defined）。<InlineMath math="e^{2\pi i(k + l)/n} = e^{2\pi ik/n}e^{2\pi il/n}" /> より準同型であり、<InlineMath math="\mu_n" /> の <InlineMath math="n" /> 個の元はちょうど <InlineMath math="k = 0, \ldots, n - 1" /> の像なので全単射である。よって <InlineMath math="\mathbb{Z}/n\mathbb{Z} \cong \mu_n" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="g : \mathbb{Z}/4\mathbb{Z} \to (\mathbb{Z}/5\mathbb{Z})^{\times}" />、<InlineMath math="g(\overline{k}) = \overline{2}^k" /> を考える。<InlineMath math="\mathrm{ord}(\overline{2}) = 4" /> なので、Proposition 2.3-1 より <InlineMath math="g" /> は well-defined である。指数法則より準同型であり、<InlineMath math="\overline{2}^0, \ldots, \overline{2}^3 = \overline{1}, \overline{2}, \overline{4}, \overline{3}" /> は相異なるので全単射である。よって <InlineMath math="(\mathbb{Z}/5\mathbb{Z})^{\times} \cong \mathbb{Z}/4\mathbb{Z}" /> である。</p>

            </ContentBox>

            <p>
                同型という関係は、「等しい」という関係と同じように扱えます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (同型は同値関係)">
                <p>(1) 同型写像 <InlineMath math="f : G \to G'" /> の逆写像 <InlineMath math="f^{-1} : G' \to G" /> も同型写像である。</p>
                <p className="mt-2">(2) 群の同型 <InlineMath math="\cong" /> は同値関係である。すなわち <InlineMath math="G \cong G" />、<InlineMath math="G \cong G' \Rightarrow G' \cong G" />、<InlineMath math="G \cong G'" /> かつ</p>
                <BlockMath math="G' \cong G'' \Rightarrow G \cong G''" />
                <p>が成り立つ。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f^{-1}" /> は全単射である。<InlineMath math="a', b' \in G'" /> について <InlineMath math="a = f^{-1}(a')" />、<InlineMath math="b = f^{-1}(b')" /> とおくと、<InlineMath math="f(ab) = f(a)f(b) = a'b'" /> なので</p>
                <BlockMath math="f^{-1}(a'b') = ab = f^{-1}(a')f^{-1}(b')" />
                <p className="mt-2">である。</p>
                <p className="mt-2">(2) 恒等写像は同型写像なので <InlineMath math="G \cong G" /> である。対称律は (1) から従う。推移律は、同型写像の合成が全単射であり、Proposition 5.1-2 (1) より準同型であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">同型で保たれる性質</h2>

            <p>
                同型な群は「名前を付け替えただけ」なので、群の演算だけで定義される性質はすべて共有します。逆に、そのような性質が異なれば同型ではありません。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-2 (同型で保たれる性質)">
                <p>同型写像 <InlineMath math="f : G \to G'" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="|G| = |G'|" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="G" /> がアーベル群であることと <InlineMath math="G'" /> がアーベル群であることは同値である。</p>
                <p className="mt-2">(3) すべての <InlineMath math="a \in G" /> について <InlineMath math="\mathrm{ord}(f(a)) = \mathrm{ord}(a)" /> であり、とくに各 <InlineMath math="k" /> について位数 <InlineMath math="k" /> の元の個数は <InlineMath math="G" /> と <InlineMath math="G'" /> で等しい。</p>
                <p className="mt-2">(4) <InlineMath math="G" /> が巡回群であることと <InlineMath math="G'" /> が巡回群であることは同値である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.3-1 (1) より <InlineMath math="f^{-1}" /> も同型写像なので、各項目で <InlineMath math="G" /> から <InlineMath math="G'" /> への向きだけを示せばよい。</p>
                <p className="mt-2">(1) <InlineMath math="f" /> は全単射である。</p>
                <p className="mt-2">(2) <InlineMath math="G" /> がアーベル群なら、<InlineMath math="f(a)f(b) = f(ab) = f(ba) = f(b)f(a)" /> であり、<InlineMath math="f" /> は全射なので <InlineMath math="G'" /> の任意の 2 元は可換である。</p>
                <p className="mt-2">(3) 正の整数 <InlineMath math="n" /> について、<InlineMath math="f(a)^n = f(a^n)" /> が <InlineMath math="e' = f(e)" /> に等しいことは、<InlineMath math="f" /> の単射性より <InlineMath math="a^n = e" /> と同値である。よって <InlineMath math="\mathrm{ord}(f(a)) = \mathrm{ord}(a)" /> である。<InlineMath math="f" /> は位数 <InlineMath math="k" /> の元全体を位数 <InlineMath math="k" /> の元全体へ全単射に写す。</p>
                <p className="mt-2">(4) <InlineMath math="G = \langle a \rangle" /> なら、<InlineMath math="G'" /> の元は <InlineMath math="f(a^k) = f(a)^k" /> と書けるので <InlineMath math="G' = \langle f(a) \rangle" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この命題を使うと、二つの群が同型でないことを示せます。
            </p>

            <ContentBox type="example" title="Example 5.3-2 (同型でない群の判定)">
                <p>(1) <InlineMath math="\mathbb{Z}/4\mathbb{Z} \not\cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> である。前者は位数 <InlineMath math="4" /> の元 <InlineMath math="\overline{1}" /> をもつが、後者の元の位数は <InlineMath math="1" /> か <InlineMath math="2" /> である（Example 1.2-9）。</p>
                <p className="mt-2">(2) <InlineMath math="S_3 \not\cong \mathbb{Z}/6\mathbb{Z}" /> である。どちらも位数 <InlineMath math="6" /> だが、<InlineMath math="S_3" /> は非可換で <InlineMath math="\mathbb{Z}/6\mathbb{Z}" /> はアーベル群である。</p>
                <p className="mt-2">(3) <InlineMath math="(\mathbb{R}, +) \not\cong \mathbb{R}^{\times}" /> である。<InlineMath math="\mathbb{R}^{\times}" /> の <InlineMath math="-1" /> は位数 <InlineMath math="2" /> だが、<InlineMath math="(\mathbb{R}, +)" /> で <InlineMath math="x + x = 0" /> となる <InlineMath math="x" /> は <InlineMath math="0" /> だけなので、位数 <InlineMath math="2" /> の元がない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">巡回群の分類</h2>

            <p>
                §2.2 の Remark で予告したように、巡回群は <InlineMath math="\mathbb{Z}" /> と <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> で尽くされます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (巡回群の分類)">
                <p>巡回群 <InlineMath math="G = \langle a \rangle" /> について、次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="G" /> が無限群ならば <InlineMath math="G \cong \mathbb{Z}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="|G| = n" /> ならば <InlineMath math="G \cong \mathbb{Z}/n\mathbb{Z}" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\varphi : \mathbb{Z} \to G" />、<InlineMath math="\varphi(k) = a^k" /> を考える。指数法則（Proposition 1.4-6）より <InlineMath math="\varphi(k + l) = a^{k+l} = a^k a^l" /> なので準同型であり、<InlineMath math="G = \langle a \rangle" /> より全射である。<InlineMath math="G" /> が無限群なら、Theorem 2.2-1 より (1) の場合にあたり、<InlineMath math="k \neq l" /> なら <InlineMath math="a^k \neq a^l" /> なので <InlineMath math="\varphi" /> は単射である。よって <InlineMath math="\varphi" /> は同型写像である。</p>
                <p className="mt-2">(2) <InlineMath math="|G| = n" /> なら、Theorem 2.2-1 (2) より <InlineMath math="a^k = a^l \Leftrightarrow k \equiv l \pmod{n}" /> である（Proposition 2.3-1 より <InlineMath math="\mathrm{ord}(a) = n" />）。そこで <InlineMath math="\psi : \mathbb{Z}/n\mathbb{Z} \to G" />、<InlineMath math="\psi(\overline{k}) = a^k" /> と定めると、「<InlineMath math="\Leftarrow" />」より well-defined であり、「<InlineMath math="\Rightarrow" />」より単射である。指数法則より準同型であり、<InlineMath math="G = \langle a \rangle" /> より全射である。よって <InlineMath math="\psi" /> は同型写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                Theorem 3.3-1 と組み合わせると、素数位数の群は一種類しかないことがわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 5.3-1 (素数位数の群)">
                <p><InlineMath math="p" /> を素数とすると、位数 <InlineMath math="p" /> の群はすべて <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> と同型である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.3-1 より位数 <InlineMath math="p" /> の群は巡回群であり、Theorem 5.3-1 (2) より <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> と同型である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                既約剰余類群のなかにも、巡回群になるものがあります。
            </p>

            <ContentBox type="example" title={<span>Example 5.3-3 (<InlineMath math="(\mathbb{Z}/7\mathbb{Z})^{\times} \cong \mathbb{Z}/6\mathbb{Z}" />)</span>}>
                <p>Example 3.3-4 より <InlineMath math="(\mathbb{Z}/7\mathbb{Z})^{\times} = \langle \overline{3} \rangle" /> は位数 <InlineMath math="6" /> の巡回群である。Theorem 5.3-1 より <InlineMath math="(\mathbb{Z}/7\mathbb{Z})^{\times} \cong \mathbb{Z}/6\mathbb{Z}" /> であり、同型写像は <InlineMath math="\overline{k} \mapsto \overline{3}^k" /> で与えられる。たとえば <InlineMath math="\overline{2} \mapsto \overline{2}" />、<InlineMath math="\overline{3} \mapsto \overline{6}" />、<InlineMath math="\overline{4} \mapsto \overline{4}" /> である。</p>

            </ContentBox>

            <p>
                直積が巡回群になるかどうかは、整数論の中国剰余定理と結びつきます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-2 (巡回群の直積)">
                <p>正の整数 <InlineMath math="m, n" /> について、<InlineMath math="\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z} \cong \mathbb{Z}/mn\mathbb{Z}" /> であるための必要十分条件は <InlineMath math="\gcd(m, n) = 1" /> である。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="G = \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}" /> とおく。<InlineMath math="|G| = mn" /> である（Proposition 1.2-3）。</p>
                <p className="mt-2"><InlineMath math="\gcd(m, n) = 1" /> とする。<InlineMath math="(\overline{1}, \overline{0})" /> の位数は <InlineMath math="m" />、<InlineMath math="(\overline{0}, \overline{1})" /> の位数は <InlineMath math="n" /> であり、<InlineMath math="G" /> はアーベル群なのでこれらは可換である。Proposition 2.3-4 より、その和 <InlineMath math="(\overline{1}, \overline{1})" /> の位数は <InlineMath math="mn = |G|" /> であり、<InlineMath math="G" /> は巡回群である。Theorem 5.3-1 より <InlineMath math="G \cong \mathbb{Z}/mn\mathbb{Z}" /> である。</p>
                <p className="mt-2"><InlineMath math="d = \gcd(m, n) > 1" /> とする。<InlineMath math="L = \mathrm{lcm}(m, n) = mn/d < mn" /> とおく（整数論）。<InlineMath math="m \mid L" />、<InlineMath math="n \mid L" /> なので、任意の <InlineMath math="(x, y) \in G" /> について <InlineMath math="L(x, y) = (Lx, Ly) = (\overline{0}, \overline{0})" /> であり、<InlineMath math="G" /> の元の位数はすべて <InlineMath math="L" /> 以下である。よって位数 <InlineMath math="mn" /> の元がなく、<InlineMath math="G" /> は巡回群でない。<InlineMath math="\mathbb{Z}/mn\mathbb{Z}" /> は巡回群なので、Proposition 5.3-2 (4) より両者は同型でない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な同型写像を書き出してみます。
            </p>

            <ContentBox type="example" title="Example 5.3-4 (直積と巡回群)">
                <p>(1) <InlineMath math="\gcd(2, 3) = 1" /> なので <InlineMath math="\mathbb{Z}/6\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}" /> である。同型写像 <InlineMath math="\overline{k} \mapsto (k \bmod 2, k \bmod 3)" /> は次のとおりである。</p>
                <BlockMath math="\begin{array}{c|cccccc} k & 0 & 1 & 2 & 3 & 4 & 5 \\ \hline (k \bmod 2, k \bmod 3) & (0, 0) & (1, 1) & (0, 2) & (1, 0) & (0, 1) & (1, 2) \end{array}" />
                <p className="mt-2">6 個の組がすべて 1 回ずつ現れており、これは中国剰余定理の主張そのものである。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/6\mathbb{Z}" /> は、<InlineMath math="\gcd(4, 6) = 2" /> なので巡回群でない。実際、すべての元が <InlineMath math="12(x, y) = (\overline{0}, \overline{0})" /> をみたし、元の位数は <InlineMath math="12" /> 以下で、位数 <InlineMath math="24" /> の元は存在しない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ケーリーの定理</h2>

            <p>
                群の定義は抽象的ですが、どんな群も、ある集合の置換の群として具体的に実現できます。鍵となるのは、群の元を「左から掛ける」操作を置換と見ることです。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-3 (ケーリーの定理)">
                <p>任意の群 <InlineMath math="G" /> は、対称群 <InlineMath math="S_G" /> のある部分群と同型である。とくに位数 <InlineMath math="n" /> の有限群は <InlineMath math="S_n" /> のある部分群と同型である。この定理を<b>ケーリーの定理（Cayley's theorem）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g \in G" /> について、<InlineMath math="\lambda_g : G \to G" />、<InlineMath math="\lambda_g(x) = gx" /> と定める。<InlineMath math="\lambda_{g^{-1}}" /> が逆写像なので、<InlineMath math="\lambda_g" /> は全単射、すなわち <InlineMath math="\lambda_g \in S_G" /> である。写像 <InlineMath math="\lambda : G \to S_G" />、<InlineMath math="g \mapsto \lambda_g" /> を考えると、</p>
                <BlockMath math="\lambda_{gh}(x) = ghx = \lambda_g(\lambda_h(x))" />
                <p className="mt-2">より <InlineMath math="\lambda_{gh} = \lambda_g \circ \lambda_h" /> であり、<InlineMath math="\lambda" /> は準同型である。<InlineMath math="\lambda_g = \mathrm{id}" /> なら <InlineMath math="g = \lambda_g(e) = e" /> なので、Proposition 5.1-4 より <InlineMath math="\lambda" /> は単射である。よって <InlineMath math="\lambda" /> は <InlineMath math="G" /> から部分群 <InlineMath math="\lambda(G) \leq S_G" />（Proposition 5.1-3）への同型写像である。</p>
                <p className="mt-2"><InlineMath math="|G| = n" /> なら、<InlineMath math="G" /> の元に <InlineMath math="1, \ldots, n" /> と番号をつけることで <InlineMath math="S_G" /> を <InlineMath math="S_n" /> と同一視できる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                小さな群で、この埋め込みを具体的に計算してみます。
            </p>

            <ContentBox type="example" title={<span>Example 5.3-5 (<InlineMath math="\mathbb{Z}/3\mathbb{Z}" /> の置換表示)</span>}>
                <p><InlineMath math="G = \mathbb{Z}/3\mathbb{Z}" /> の元 <InlineMath math="\overline{0}, \overline{1}, \overline{2}" /> に番号 <InlineMath math="1, 2, 3" /> をつける。<InlineMath math="\lambda_{\overline{1}}" /> は <InlineMath math="x \mapsto \overline{1} + x" /> なので、<InlineMath math="\overline{0} \mapsto \overline{1}" />、<InlineMath math="\overline{1} \mapsto \overline{2}" />、<InlineMath math="\overline{2} \mapsto \overline{0}" />、すなわち番号では <InlineMath math="1 \mapsto 2 \mapsto 3 \mapsto 1" /> であり、<InlineMath math="(1\,2\,3)" /> になる。同様に <InlineMath math="\lambda_{\overline{2}} = (1\,3\,2)" />、<InlineMath math="\lambda_{\overline{0}} = e" /> である。よって <InlineMath math="\mathbb{Z}/3\mathbb{Z} \cong \langle (1\,2\,3) \rangle \leq S_3" /> である。</p>

            </ContentBox>

            <p>
                ケーリーの定理は、群論の歴史を振り返るうえでも意味のある定理です。
            </p>

            <ContentBox type="remark" title="ケーリーの定理の意味">
                <p>群論は、ラグランジュやガロアによる「方程式の解の置換」の研究から始まりました。当初は群といえば置換の群のことでした。1854 年にケーリーは、演算表だけで群を抽象的に定義する見方を提案し、同時にそのような抽象的な群がいつも置換群として実現できることを示しました。ケーリーの定理は、抽象的な定義が具体的な置換群の研究を何も失わずに一般化していることを保証しています。ただし <InlineMath math="S_G" /> は <InlineMath math="G" /> よりはるかに大きい（<InlineMath math="|S_G| = |G|!" />）ので、実際の計算では、より小さな対称群への埋め込みが使われることも多いです。</p>

            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「同型写像」について見てきました。最後に、要点をまとめておきます。次の §5.4 では「自己同型群」を扱います。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>全単射な準同型を同型写像といい、同型写像があるとき <InlineMath math="G \cong G'" /> と書く。同型は同値関係である。</li>
                    <li>同型写像は位数・可換性・各元の位数・巡回性を保つ。これらが異なれば同型ではない。</li>
                    <li>巡回群は <InlineMath math="\mathbb{Z}" /> または <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> と同型であり、素数位数の群は <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> と同型である。</li>
                    <li><InlineMath math="\mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z} \cong \mathbb{Z}/mn\mathbb{Z}" /> であるのは <InlineMath math="\gcd(m, n) = 1" /> のときに限る。</li>
                    <li>ケーリーの定理：任意の群は対称群の部分群と同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
