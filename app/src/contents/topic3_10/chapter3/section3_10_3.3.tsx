import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function AlgebraicClosure() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                分解体は 1 つの多項式の根をすべて含む体でした。この節では、すべての多項式の根を一度に含む体を考えます。複素数体 <InlineMath math="\mathbb{C}" /> がその典型で、どんな複素係数の多項式も <InlineMath math="\mathbb{C}" /> の中で 1 次式の積に分解します。任意の体について、このような「最終的な拡大体」が存在し、しかも同型を除いて一意であることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数閉体</h2>

            <p className="leading-relaxed">
                それ以上拡大しても新しい根が得られない体を定義します。
            </p>

            <ContentBox type="definition" title="Definition 3.3-1 (代数閉体)">
                <p>体 <InlineMath math="F" /> について、<InlineMath math="F[x]" /> の定数でない多項式がすべて <InlineMath math="F" /> に根をもつとき、<InlineMath math="F" /> を<b>代数閉体（algebraically closed field）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-1 (代数閉体とそうでない体)">
                <p>(1) <InlineMath math="\mathbb{C}" /> は代数閉体である。これは代数学の基本定理であり、複素解析を用いた証明が 3-2 複素解析I で与えられる。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{R}" /> は <InlineMath math="x^2 + 1" /> が根をもたないので代数閉体でない。<InlineMath math="\mathbb{Q}" /> も同様である。</p>
                <p className="mt-2">(3) 有限体 <InlineMath math="F" /> は代数閉体でない。多項式</p>
                <BlockMath math="g(x) = \prod_{a \in F} (x - a) + 1" />
                <p>は定数でなく、すべての <InlineMath math="a \in F" /> で <InlineMath math="g(a) = 1 \neq 0" /> なので、<InlineMath math="F" /> に根をもたない。特に、代数閉体は必ず無限体である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                代数閉体は、いくつかの同値な言い方で特徴づけられます。特に (4) は「代数拡大の意味でこれ以上大きくならない」ことを表しています。
            </p>

            <ContentBox type="proposition" title="Proposition 3.3-1 (代数閉体の同値条件)">
                <p>体 <InlineMath math="F" /> について、次の 4 条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="F" /> は代数閉体である。</p>
                <p className="mt-2">(2) <InlineMath math="F[x]" /> の定数でない多項式は、すべて <InlineMath math="F[x]" /> で 1 次式の積に分解する。</p>
                <p className="mt-2">(3) <InlineMath math="F" /> 上の既約多項式は 1 次式に限る。</p>
                <p className="mt-2">(4) <InlineMath math="F" /> の代数拡大は <InlineMath math="F" /> 自身に限る。すなわち、<InlineMath math="K/F" /> が代数拡大なら <InlineMath math="K = F" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：次数 <InlineMath math="n" /> についての帰納法による。<InlineMath math="f" /> は根 <InlineMath math="a \in F" /> をもつので、因数定理より <InlineMath math="f = (x - a)g" />、<InlineMath math="\deg g = n - 1" /> と書け、<InlineMath math="g" /> に帰納法の仮定を使う。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (3)：既約多項式が 1 次式の積に分解するなら、因子は 1 つしかありえないので、それ自身が 1 次式である。</p>
                <p className="mt-2">(3) <InlineMath math="\Rightarrow" /> (4)：<InlineMath math="K/F" /> を代数拡大とし、<InlineMath math="\alpha \in K" /> とする。<InlineMath math="\mathrm{min}_F(\alpha)" /> は既約なので 1 次式 <InlineMath math="x - a" />（<InlineMath math="a \in F" />）であり、<InlineMath math="\alpha = a \in F" /> である。</p>
                <p className="mt-2">(4) <InlineMath math="\Rightarrow" /> (1)：<InlineMath math="f" /> を定数でない多項式とし、その既約因子 <InlineMath math="p" /> をとる。クロネッカーの構成による <InlineMath math="K = F[x]/(p)" /> は有限次拡大なので代数拡大であり、(4) より <InlineMath math="K = F" />、すなわち <InlineMath math="\deg p = [K : F] = 1" /> である。1 次式 <InlineMath math="p" /> は <InlineMath math="F" /> に根をもち、それは <InlineMath math="f" /> の根である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{C}" /> の中で代数的数だけを集めても、代数閉体が得られます。
            </p>

            <ContentBox type="example" title={<span>Example 3.3-2 (<InlineMath math="\overline{\mathbb{Q}}" /> は代数閉体)</span>}>
                <p>代数的数全体 <InlineMath math="\overline{\mathbb{Q}}" /> は、Corollary 1.3-1 (2) より <InlineMath math="\mathbb{C}" /> の部分体である。定数でない <InlineMath math="\displaystyle f = \sum_{k=0}^{n} a_k x^k \in \overline{\mathbb{Q}}[x]" /> をとる。代数学の基本定理より <InlineMath math="f" /> は根 <InlineMath math="\alpha \in \mathbb{C}" /> をもつ。<InlineMath math="E = \mathbb{Q}(a_0, \ldots, a_n)" /> とすると、<InlineMath math="a_k" /> は代数的なので Corollary 1.3-1 (1) より <InlineMath math="[E : \mathbb{Q}] < \infty" /> である。<InlineMath math="\alpha" /> は <InlineMath math="E" /> 上代数的なので <InlineMath math="[E(\alpha) : E] < \infty" /> であり、連鎖律より</p>
                <BlockMath math="[E(\alpha) : \mathbb{Q}] = [E(\alpha) : E]\,[E : \mathbb{Q}] < \infty" />
                <p>である。Theorem 1.2-1 より <InlineMath math="\alpha" /> は <InlineMath math="\mathbb{Q}" /> 上代数的、すなわち <InlineMath math="\alpha \in \overline{\mathbb{Q}}" /> である。よって <InlineMath math="\overline{\mathbb{Q}}" /> は代数閉体である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数閉包の存在と一意性</h2>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{C}" /> は <InlineMath math="\mathbb{Q}" /> を含む代数閉体ですが、<InlineMath math="\mathbb{Q}" /> から見ると超越数を含む余分に大きな体です。代数拡大であって代数閉体であるものを考えます。
            </p>

            <ContentBox type="definition" title="Definition 3.3-2 (代数閉包)">
                <p>体 <InlineMath math="F" /> の拡大体 <InlineMath math="\overline{F}" /> が、<InlineMath math="F" /> 上の代数拡大であり、かつ代数閉体であるとき、<InlineMath math="\overline{F}" /> を <InlineMath math="F" /> の<b>代数閉包（algebraic closure）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.3-3 (代数閉包の例)">
                <p>(1) <InlineMath math="\mathbb{C}" /> は代数閉体で、<InlineMath math="\mathbb{C}/\mathbb{R}" /> は代数拡大（Example 1.2-4）なので、<InlineMath math="\mathbb{C}" /> は <InlineMath math="\mathbb{R}" /> の代数閉包である。</p>
                <p className="mt-2">(2) <InlineMath math="\overline{\mathbb{Q}}" /> は代数閉体（Example 3.3-2）で、定義から <InlineMath math="\mathbb{Q}" /> 上代数的なので、<InlineMath math="\mathbb{Q}" /> の代数閉包である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{C}" /> は <InlineMath math="\pi" /> を含み <InlineMath math="\mathbb{Q}" /> 上代数的でないので、<InlineMath math="\mathbb{Q}" /> の代数閉包ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Q}" /> や <InlineMath math="\mathbb{R}" /> の場合は <InlineMath math="\mathbb{C}" /> を手がかりにできましたが、一般の体（たとえば有限体や <InlineMath math="\mathbb{F}_p(t)" />）では、代数閉包を一から作る必要があります。その構成と一意性の証明には、ツォルンの補題（選択公理）が使われます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.3-1 (代数閉包の存在と一意性)">
                <p>(1) 任意の体 <InlineMath math="F" /> は代数閉包をもつ。</p>
                <p className="mt-2">(2) <InlineMath math="\Omega, \Omega'" /> を <InlineMath math="F" /> の代数閉包とすると、<InlineMath math="F" /> の元を固定する同型 <InlineMath math="\Omega \to \Omega'" /> が存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1)（第 1 段）任意の体 <InlineMath math="k" /> について、<InlineMath math="k[x]" /> の定数でない多項式すべてが根をもつ拡大体 <InlineMath math="k_1" /> を作る。<InlineMath math="k[x]" /> の定数でないモニック多項式 <InlineMath math="f" /> ごとに変数 <InlineMath math="X_f" /> を用意し、多項式環 <InlineMath math="A = k[X_f]" /> と、<InlineMath math="f(X_f)" /> たちで生成されるイデアル <InlineMath math="I" /> を考える。<InlineMath math="I = A" /> と仮定すると、有限個の <InlineMath math="f_1, \ldots, f_m" /> と <InlineMath math="g_i \in A" /> で <InlineMath math="\displaystyle \sum_i g_i f_i(X_{f_i}) = 1" /> となる。クロネッカーの構成を繰り返して <InlineMath math="f_1, \ldots, f_m" /> の根 <InlineMath math="\alpha_1, \ldots, \alpha_m" /> を含む拡大体を作り、<InlineMath math="X_{f_i} = \alpha_i" />（他の変数は <InlineMath math="0" />）を代入すると <InlineMath math="0 = 1" /> となって矛盾する。よって <InlineMath math="I \neq A" /> であり、<InlineMath math="I" /> を含む極大イデアル <InlineMath math="M" /> がある（3-9 環論 Corollary 3.3-1）。<InlineMath math="k_1 = A/M" /> は体で、<InlineMath math="k" /> を含み、各 <InlineMath math="f" /> は根 <InlineMath math="X_f + M" /> をもつ。</p>
                <p className="mt-2">（第 2 段）<InlineMath math="k_0 = F" /> から始めて第 1 段を繰り返し、<InlineMath math="F = k_0 \subset k_1 \subset k_2 \subset \cdots" /> を作り、<InlineMath math="\displaystyle L = \bigcup_n k_n" /> とおく。<InlineMath math="L" /> は体で、<InlineMath math="L[x]" /> の多項式の係数は有限個なのである <InlineMath math="k_n" /> に属し、その多項式は <InlineMath math="k_{n+1}" /> に根をもつ。よって <InlineMath math="L" /> は代数閉体である。</p>
                <p className="mt-2">（第 3 段）<InlineMath math="\overline{F}" /> を <InlineMath math="L" /> の元で <InlineMath math="F" /> 上代数的なもの全体とする。Corollary 1.3-1 (2) より <InlineMath math="\overline{F}" /> は体で、<InlineMath math="F" /> 上代数的である。<InlineMath math="\overline{F}[x]" /> の定数でない多項式は <InlineMath math="L" /> に根 <InlineMath math="\alpha" /> をもち、Example 3.3-2 と同じ連鎖律の議論により <InlineMath math="\alpha" /> は <InlineMath math="F" /> 上代数的なので <InlineMath math="\alpha \in \overline{F}" /> である。よって <InlineMath math="\overline{F}" /> は <InlineMath math="F" /> の代数閉包である。</p>
                <p className="mt-2">(2) 組 <InlineMath math="(E, \tau)" />（<InlineMath math="F \subset E \subset \Omega" /> は中間体、<InlineMath math="\tau : E \to \Omega'" /> は <InlineMath math="F" /> を固定する体の準同型）全体の集合に、「<InlineMath math="E_1 \subset E_2" /> かつ <InlineMath math="\tau_2" /> が <InlineMath math="\tau_1" /> の延長」で順序を入れる。全順序部分集合は、体の合併とそこで定義される写像を上界にもつので、ツォルンの補題（3-9 環論 Theorem 3.3-1）より極大元 <InlineMath math="(E, \tau)" /> がある。<InlineMath math="E \neq \Omega" /> なら、<InlineMath math="\alpha \in \Omega \setminus E" /> と <InlineMath math="p = \mathrm{min}_E(\alpha)" /> をとる。<InlineMath math="\Omega'" /> は代数閉体なので <InlineMath math="\tau p" /> は根 <InlineMath math="\alpha'" /> をもち、Lemma 3.1-1 により <InlineMath math="\tau" /> は <InlineMath math="E(\alpha) \to \tau(E)(\alpha')" /> に延長できる。これは極大性に反するので <InlineMath math="E = \Omega" /> である。像 <InlineMath math="\tau(\Omega)" /> は <InlineMath math="\Omega" /> と同型なので代数閉体であり、<InlineMath math="\Omega'" /> は <InlineMath math="F" /> 上、したがって <InlineMath math="\tau(\Omega)" /> 上代数的なので、Proposition 3.3-1 (4) より <InlineMath math="\tau(\Omega) = \Omega'" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                有限体の代数閉包は、第 4 章で調べる有限体の部分体構造を使うと、具体的に記述できます。
            </p>

            <ContentBox type="example" title={<span>Example 3.3-4 (<InlineMath math="\mathbb{F}_p" /> の代数閉包)</span>}>
                <p>第 4 章で示すように、<InlineMath math="\mathbb{F}_p" /> の代数閉包 <InlineMath math="\Omega" /> の中には、各 <InlineMath math="n" /> について位数 <InlineMath math="p^n" /> の部分体 <InlineMath math="\mathbb{F}_{p^n}" /> がただ 1 つあり、<InlineMath math="\mathbb{F}_{p^m} \subset \mathbb{F}_{p^n} \iff m \mid n" /> である。<InlineMath math="1! \mid 2! \mid 3! \mid \cdots" /> なので <InlineMath math="\mathbb{F}_{p^{1!}} \subset \mathbb{F}_{p^{2!}} \subset \cdots" /> は増大列であり、</p>
                <BlockMath math="\overline{\mathbb{F}_p} = \bigcup_{n \geq 1} \mathbb{F}_{p^{n!}}" />
                <p>となる。実際、<InlineMath math="\alpha \in \Omega" /> は有限次拡大 <InlineMath math="\mathbb{F}_p(\alpha) = \mathbb{F}_{p^m}" /> に属し、<InlineMath math="m \mid m!" /> なので <InlineMath math="\alpha \in \mathbb{F}_{p^{m!}}" /> である。特に <InlineMath math="\overline{\mathbb{F}_p}" /> は可算無限集合である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                代数閉包の理論について、2 つの注意を述べます。
            </p>

            <ContentBox type="remark" title="代数閉包と選択公理">
                <p>代数閉包の存在と一意性の証明には、極大イデアルの存在やツォルンの補題が使われました。<InlineMath math="\mathbb{Q}" /> や <InlineMath math="\mathbb{F}_p" /> のような可算な体では選択公理を避けた構成も可能ですが、一般の体では何らかの選択公理が必要になります。また、一意性は「同型が存在する」という意味であり、同型は一意的ではありません。たとえば <InlineMath math="\overline{\mathbb{Q}}" /> から自分自身への <InlineMath math="\mathbb{Q}" /> 上の同型は無数にあり（複素共役もその 1 つです）、それらのなす群 <InlineMath math="\mathrm{Gal}(\overline{\mathbb{Q}}/\mathbb{Q})" />（絶対ガロア群）は整数論の中心的な研究対象です。無限次のガロア理論は 4-11 体論II で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§3.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>定数でない多項式がすべて根をもつ体を代数閉体といい、それは既約多項式が 1 次式に限ること、自明でない代数拡大をもたないことと同値である。</li>
                    <li><InlineMath math="\mathbb{C}" /> と <InlineMath math="\overline{\mathbb{Q}}" /> は代数閉体であり、有限体は代数閉体でない。</li>
                    <li>代数拡大で代数閉体であるものを代数閉包といい、任意の体は代数閉包をもち、それは同型を除いて一意である。</li>
                    <li>証明にはツォルンの補題が使われ、代数閉包の間の同型は一意ではない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
