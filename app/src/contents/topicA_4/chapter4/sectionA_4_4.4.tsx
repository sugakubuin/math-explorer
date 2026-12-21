import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig4_4_1 } from '../figures/Figures';

export default function PolynomialHierarchy() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">NP の問題は、「ある証明書が存在して、検証が通る」という、<InlineMath math="\exists" /> 1 つの量化で書けました。co-NP は、「すべての証明書について、検証が通る」という、<InlineMath math="\forall" /> 1 つで書けます。ここに、量化記号を、<InlineMath math="\exists" />、<InlineMath math="\forall" /> と交互に何回も重ねていくと、P と PSPACE の間に、無限に続く階層が得られます。これが、多項式階層です。</p>

            <p className="leading-relaxed">この節では、多項式階層を定め、量化記号の個数が増えるにつれて、クラスが大きくなることを見ます。そして、階層が一定の段で止まる（崩壊する）ための条件を調べます。階層が崩壊すると、P と NP の関係のような、大きな帰結が従います。そのため、「階層は崩壊しない」という予想が、計算量理論の標準的な仮定になっています。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">量化子による定義</h2>

            <ContentBox type="definition" title="Definition 4.4-1 (多項式階層)">
                <p>整数 <InlineMath math="k \ge 1" /> について、言語 <InlineMath math="L" /> が <InlineMath math="\Sigma_k^p" /> に属するとは、多項式 <InlineMath math="q" /> と、多項式時間で判定できる述語 <InlineMath math="R" /> があって、すべての <InlineMath math="x" /> について、次が成り立つことをいう。ただし、各 <InlineMath math="u_i" /> は、長さが <InlineMath math="q(|x|)" /> 以下の語を動き、量化記号は、<InlineMath math="\exists" /> から始めて交互に並ぶ。</p>
                <BlockMath math="x \in L \iff \exists u_1\, \forall u_2\, \exists u_3 \cdots Q_k u_k\ R(x, u_1, \ldots, u_k)" />
                <p><InlineMath math="\Pi_k^p" /> は、量化記号が <InlineMath math="\forall" /> から始まる場合である。<InlineMath math="\Sigma_0^p = \Pi_0^p = P" /> とし、<b>多項式階層</b>を、次で定める。</p>
                <BlockMath math="\mathrm{PH} = \bigcup_{k \ge 0} \Sigma_k^p" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.4-1 (NP、co-NP、最小論理式の判定)">
                <p><InlineMath math="k = 1" /> のとき、<InlineMath math="x \in L \iff \exists u_1\, R(x, u_1)" /> は、証明書 <InlineMath math="u_1" /> による NP の定義そのものなので、<InlineMath math="\Sigma_1^p = \mathrm{NP}" /> である。<InlineMath math="\Pi_1^p" /> は、<InlineMath math="\forall u_1\, R(x, u_1)" /> で、<InlineMath math="\Pi_1^p = \text{co-NP}" /> である（TAUT がその例）。</p>
                <p className="mt-2"><InlineMath math="k = 2" /> の例として、<b>最小論理式の判定</b>（MIN-FORMULA）を考える。論理式 <InlineMath math="\psi" /> が<b>最小</b>であるとは、<InlineMath math="\psi" /> より短い、同じ真理値表をもつ論理式がないことをいう。</p>
                <BlockMath math="\psi \in \text{MIN-FORMULA} \iff \forall \psi'\ (|\psi'| < |\psi|)\ \exists a\ \ \psi'(a) \ne \psi(a)" />
                <p>ここで、<InlineMath math="\psi'" /> は、<InlineMath math="\psi" /> より短い論理式、<InlineMath math="a" /> は変数の割り当てで、<InlineMath math="\psi'(a) \ne \psi(a)" /> は多項式時間で判定できる。よって MIN-FORMULA <InlineMath math="\in \Pi_2^p" /> である。たとえば、<InlineMath math="\psi = x \lor (x \land y)" /> は、より短い <InlineMath math="x" /> と同じ真理値表をもつので、最小でない。</p>
            </ContentBox>

            <p className="leading-relaxed">多項式階層の各クラスは、否定と、量化記号の追加で、互いに結びついています。量化記号の個数を増やすと、クラスは大きくなる方向に、一応つながっていきます。</p>

            <ContentBox type="proposition" title="Proposition 4.4-1 (多項式階層の基本性質)">
                <p>すべての <InlineMath math="k \ge 0" /> について、次が成り立つ。</p>
                <p>(1) <InlineMath math="\Pi_k^p = \text{co-}\Sigma_k^p" /> である。</p>
                <p>(2) <InlineMath math="\Sigma_k^p \cup \Pi_k^p \subseteq \Sigma_{k+1}^p \cap \Pi_{k+1}^p" /> である。</p>
                <p>(3) <InlineMath math="\mathrm{PH} \subseteq \mathrm{PSPACE}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="L \in \Sigma_k^p" /> に対して、<InlineMath math="x \notin L" /> は、<InlineMath math="\forall u_1\, \exists u_2 \cdots \lnot R(x, u_1, \ldots, u_k)" /> と同値である（量化記号を否定すると、<InlineMath math="\exists" /> と <InlineMath math="\forall" /> が入れ替わる）。述語 <InlineMath math="\lnot R" /> も多項式時間で判定できるので、<InlineMath math="\overline{L} \in \Pi_k^p" /> である。逆も同様である。</p>
                <p className="mt-2">(2) <InlineMath math="L \in \Sigma_k^p" /> とする。<InlineMath math="R" /> が使わない変数 <InlineMath math="u_{k+1}" /> を、最後に加えれば、<InlineMath math="L \in \Sigma_{k+1}^p" /> である。また、<InlineMath math="R" /> が使わない変数 <InlineMath math="u_0" /> を、<InlineMath math="\forall" /> で、最初に加えれば、<InlineMath math="L \in \Pi_{k+1}^p" /> である。<InlineMath math="L \in \Pi_k^p" /> の場合も同様である。</p>
                <p className="mt-2">(3) <InlineMath math="L \in \Sigma_k^p" /> とする。入力 <InlineMath math="x" /> に対して、<InlineMath math="u_1, \ldots, u_k" /> の動く範囲は、長さが <InlineMath math="q(|x|)" /> 以下の語で、<InlineMath math="k" /> は定数なので、<InlineMath math="k" /> 重の入れ子の再帰（Proposition 3.3-1 と同様の評価）で、量化記号を 1 つずつ評価できる。各階層で保持するのは、現在の語 <InlineMath math="u_i" /> だけで、領域を使い回せる。したがって、空間は、<InlineMath math="O(k \cdot q(|x|))" /> に、<InlineMath math="R" /> の判定に必要な多項式の空間を加えたもので、多項式である。よって <InlineMath math="L \in \mathrm{PSPACE}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">3 つの量化記号のブロックをもつ問題の例で、定義を確かめます。</p>

            <ContentBox type="example" title={<span>Example 4.4-2 (3 ブロックの式は <InlineMath math="\Sigma_3^p" /> に属する)</span>}>
                <p>変数の 3 つの組 <InlineMath math="x, y, z" /> をもつ論理式 <InlineMath math="\varphi(x, y, z)" /> について、<InlineMath math="\exists x\, \forall y\, \exists z\ \varphi(x, y, z)" /> が真であるかどうかを判定する言語を考える。述語 <InlineMath math="R(\varphi, x, y, z) = \varphi(x, y, z)" /> は、<InlineMath math="\varphi" /> に値を代入して評価するだけなので、多項式時間で判定できる。量化記号の列は <InlineMath math="\exists, \forall, \exists" /> の 3 つなので、この言語は <InlineMath math="\Sigma_3^p" /> に属する。</p>
                <p className="mt-2">具体的に、<InlineMath math="\varphi = (x \lor y) \land (\lnot y \lor z)" /> とする。<InlineMath math="x = 1" /> を選ぶと、第 1 の節は、すべての <InlineMath math="y" /> で真になる。<InlineMath math="z" /> は <InlineMath math="y" /> を見てから選べるので、<InlineMath math="z = 1" /> とすれば、第 2 の節も真になる。よって、<InlineMath math="\exists x\, \forall y\, \exists z\ \varphi" /> は真である。<InlineMath math="x = 0" /> では、<InlineMath math="y = 0" /> で第 1 の節が偽になり、<InlineMath math="\forall y" /> が成り立たない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">階層の崩壊</h2>

            <p className="leading-relaxed">階層の各段が、本当に違うものかどうかは、まだ分かっていません。もし、ある段で <InlineMath math="\Sigma_k^p = \Pi_k^p" /> が成り立つならば、階層は、その段で止まってしまいます。</p>

            <ContentBox type="theorem" title="Theorem 4.4-1 (多項式階層の崩壊)">
                <p>ある <InlineMath math="k \ge 1" /> について <InlineMath math="\Sigma_k^p = \Pi_k^p" /> ならば、<InlineMath math="\mathrm{PH} = \Sigma_k^p" /> である。特に、<InlineMath math="P = \mathrm{NP}" /> ならば、<InlineMath math="\mathrm{PH} = P" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Sigma_j^p = \Pi_j^p" /> が成り立つ <InlineMath math="j \ge k" /> について、<InlineMath math="\Sigma_{j+1}^p \subseteq \Sigma_j^p" /> を示す。<InlineMath math="L \in \Sigma_{j+1}^p" /> とすると、次のように書ける。</p>
                <BlockMath math="x \in L \iff \exists u_1\ \Psi(x, u_1), \quad \Psi(x, u_1) \equiv \forall u_2\, \exists u_3 \cdots R" />
                <p className="mt-2">組 <InlineMath math="(x, u_1)" /> に対する述語 <InlineMath math="\Psi" /> は、<InlineMath math="\Pi_j^p" /> の言語 <InlineMath math="\{(x, u_1) \mid \Psi(x, u_1)\}" /> を定める。<InlineMath math="\Pi_j^p = \Sigma_j^p" /> なので、この言語は、<InlineMath math="\Sigma_j^p" /> の形 <InlineMath math="\exists v_1\, \forall v_2 \cdots R'(x, u_1, v_1, \ldots, v_j)" /> にも書ける。よって、次が成り立つ。</p>
                <BlockMath math="x \in L \iff \exists u_1\, \exists v_1\, \forall v_2 \cdots R'(x, u_1, v_1, \ldots)" />
                <p className="mt-2">先頭の 2 つの <InlineMath math="\exists" /> を、組 <InlineMath math="(u_1, v_1)" /> を 1 つの語とみなして 1 つにまとめれば、量化記号の個数は <InlineMath math="j" /> になる。よって <InlineMath math="L \in \Sigma_j^p" /> である。</p>
                <p className="mt-2">帰納法で、すべての <InlineMath math="j \ge k" /> について <InlineMath math="\Sigma_j^p = \Sigma_k^p" /> を示す。<InlineMath math="j = k" /> のときは自明である。<InlineMath math="\Sigma_j^p = \Sigma_k^p" /> と仮定すると、Proposition 4.4-1 (1) により、<InlineMath math="\Pi_j^p = \text{co-}\Sigma_j^p = \text{co-}\Sigma_k^p = \Pi_k^p = \Sigma_k^p = \Sigma_j^p" /> である。よって上の議論が使えて、<InlineMath math="\Sigma_{j+1}^p \subseteq \Sigma_j^p = \Sigma_k^p" /> である。逆の包含は Proposition 4.4-1 (2) による。したがって <InlineMath math="\displaystyle \mathrm{PH} = \bigcup_j \Sigma_j^p = \Sigma_k^p" /> である。</p>
                <p className="mt-2">最後に、<InlineMath math="P = \mathrm{NP}" /> とする。このとき <InlineMath math="\text{co-NP} = \text{co-}P = P" /> なので、<InlineMath math="\Sigma_1^p = \mathrm{NP} = P = \text{co-NP} = \Pi_1^p" /> である。よって <InlineMath math="k = 1" /> として、<InlineMath math="\mathrm{PH} = \Sigma_1^p = \mathrm{NP} = P" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 4.4-1 の証明の中心は、先頭の量化記号以外の部分を、同じ型の別の形に書き直して、量化記号を 1 つ減らすことです。具体的に、NP と co-NP が等しい場合で、この操作を見てみます。</p>

            <ContentBox type="example" title="Example 4.4-3 (NP = co-NP のときの崩壊)">
                <p><InlineMath math="\mathrm{NP} = \text{co-NP}" /> とする。<InlineMath math="L \in \Sigma_2^p" /> を、<InlineMath math="x \in L \iff \exists u\, \forall v\, R(x, u, v)" /> と書く。組 <InlineMath math="(x, u)" /> について、<InlineMath math="\forall v\, R(x, u, v)" /> は co-NP の述語なので、<InlineMath math="\mathrm{NP} = \text{co-NP}" /> により、NP の述語 <InlineMath math="\exists w\, R'(x, u, w)" /> と同値である。よって、<InlineMath math="x \in L \iff \exists u\, \exists w\, R'(x, u, w)" /> となり、<InlineMath math="(u, w)" /> を 1 つの証明書とみなせば、<InlineMath math="L \in \mathrm{NP}" /> である。</p>
                <p className="mt-2">たとえば、MIN-FORMULA は <InlineMath math="\Pi_2^p" /> に属する（Example 4.4-1）が、<InlineMath math="\mathrm{NP} = \text{co-NP}" /> ならば、MIN-FORMULA の補言語が NP に入り、MIN-FORMULA 自体も、1 つの証明書で検証できるようになる。階層全体が、第 1 段に崩壊する。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、階層の上端に関する結果です。多項式階層と PSPACE が一致するならば、階層は、有限段で崩壊します。</p>

            <ContentBox type="proposition" title="Proposition 4.4-2 (PH = PSPACE と崩壊)">
                <p><InlineMath math="\mathrm{PH} = \mathrm{PSPACE}" /> ならば、ある <InlineMath math="k" /> で <InlineMath math="\mathrm{PH} = \Sigma_k^p" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{PH} = \mathrm{PSPACE}" /> とする。TQBF は PSPACE に属する（Proposition 3.3-1）ので、TQBF <InlineMath math="\in \mathrm{PH}" /> であり、ある <InlineMath math="k" /> で TQBF <InlineMath math="\in \Sigma_k^p" /> である。任意の <InlineMath math="A \in \mathrm{PSPACE}" /> について、Theorem 3.3-1 により、<InlineMath math="A \le_p \mathrm{TQBF}" /> で、変換を <InlineMath math="f" /> とする。TQBF の <InlineMath math="\Sigma_k^p" /> の表示の述語 <InlineMath math="R" /> に、<InlineMath math="f(x)" /> を代入すれば、<InlineMath math="x \in A \iff \exists u_1 \cdots Q_k u_k\, R(f(x), u_1, \ldots, u_k)" /> である。<InlineMath math="f" /> は多項式時間で計算でき、<InlineMath math="f(x)" /> の長さは <InlineMath math="|x|" /> の多項式なので、これも <InlineMath math="\Sigma_k^p" /> の表示である。よって <InlineMath math="A \in \Sigma_k^p" /> で、<InlineMath math="\mathrm{PSPACE} \subseteq \Sigma_k^p \subseteq \mathrm{PH} = \mathrm{PSPACE}" /> となり、<InlineMath math="\mathrm{PH} = \Sigma_k^p" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <Figure label="Figure 4.4-1" caption={<>多項式階層。下から、<InlineMath math="P = \Sigma_0^p = \Pi_0^p" />、<InlineMath math="\Sigma_1^p = \mathrm{NP}" /> と <InlineMath math="\Pi_1^p = \text{co-NP}" />、<InlineMath math="\Sigma_2^p" /> と <InlineMath math="\Pi_2^p" /> と続き、すべての和集合 PH が PSPACE に含まれる。どの包含が真かは、分かっていない。</>}>
                <Fig4_4_1 />
            </Figure>

            <p className="leading-relaxed">階層についての、現在の理解を、まとめておきます。</p>

            <ContentBox type="remark" title="階層は崩壊しないという予想と、カープ＝リプトンの定理への予告">
                <p>多項式階層が、どの段でも崩壊しない、すなわち、すべての <InlineMath math="k" /> で <InlineMath math="\Sigma_k^p \subsetneq \Sigma_{k+1}^p" /> であるという予想は、<InlineMath math="P \ne \mathrm{NP}" /> の自然な拡張です。ただし、これも証明されていません。この予想は、さまざまな条件の下で、帰結を導くのに使われます。たとえば、Theorem 4.4-1 により、「<InlineMath math="\mathrm{NP} = \text{co-NP}" /> ならば、階層は崩壊する」ので、「階層が崩壊しない」という予想は、<InlineMath math="\mathrm{NP} \ne \text{co-NP}" /> という予想を含みます。</p>
                <p className="mt-2">次の章では、カープ＝リプトンの定理を学びます。NP のすべての言語が、多項式サイズの回路で判定できる（<InlineMath math="\mathrm{NP} \subseteq \mathrm{P/poly}" />）ならば、<InlineMath math="\mathrm{PH} = \Sigma_2^p" /> に崩壊する、という定理です。つまり、NP が、小さな回路で解けないことは、階層が崩壊しないという予想から、従うことになります。また、トーダの定理により、PH は、数え上げの問題のクラス <InlineMath math="P^{\#P}" /> に含まれることが知られています。</p>
            </ContentBox>

            <p className="leading-relaxed">第 5 章では、時間や空間の代わりに、回路の大きさと、確率を使って、計算を測ります。</p>

            <ContentBox type="note" title="§4.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>量化記号を交互に <InlineMath math="k" /> 個重ねて、<InlineMath math="\Sigma_k^p" />、<InlineMath math="\Pi_k^p" /> を定め、その和集合を多項式階層 PH という。<InlineMath math="\Sigma_1^p = \mathrm{NP}" />、<InlineMath math="\Pi_1^p = \text{co-NP}" /> である（Definition 4.4-1）。</li>
                    <li><InlineMath math="\Pi_k^p = \text{co-}\Sigma_k^p" />、<InlineMath math="\Sigma_k^p \cup \Pi_k^p \subseteq \Sigma_{k+1}^p \cap \Pi_{k+1}^p" />、<InlineMath math="\mathrm{PH} \subseteq \mathrm{PSPACE}" /> が成り立つ（Proposition 4.4-1）。</li>
                    <li>ある <InlineMath math="k" /> で <InlineMath math="\Sigma_k^p = \Pi_k^p" /> ならば、階層は第 <InlineMath math="k" /> 段に崩壊する。<InlineMath math="P = \mathrm{NP}" /> ならば <InlineMath math="\mathrm{PH} = P" /> である（Theorem 4.4-1）。<InlineMath math="\mathrm{PH} = \mathrm{PSPACE}" /> ならば、階層は崩壊する（Proposition 4.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
