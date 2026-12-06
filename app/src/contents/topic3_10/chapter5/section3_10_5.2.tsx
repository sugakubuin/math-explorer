import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FixedFieldsAndArtinsTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                §5.1 では、拡大 <InlineMath math="K/F" /> から群 <InlineMath math="\mathrm{Aut}(K/F)" /> を作りました。この節では逆向きに、自己同型の群 <InlineMath math="H" /> から、<InlineMath math="H" /> で動かない元のなす体（固定体）を作ります。アルティンの定理は、有限群 <InlineMath math="H" /> の固定体の上で <InlineMath math="K" /> がちょうど次数 <InlineMath math="|H|" /> の拡大になることを主張します。これを使って、ガロア拡大のいくつかの同値な特徴づけを導きます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固定体とアルティンの定理</h2>

            <p className="leading-relaxed">
                自己同型の集合から部分体を作る操作を定義します。
            </p>

            <ContentBox type="definition" title="Definition 5.2-1 (固定体)">
                <p>体 <InlineMath math="K" /> の自己同型からなる集合 <InlineMath math="H" /> に対し、</p>
                <BlockMath math="K^H = \{a \in K \mid \text{すべての } \sigma \in H \text{ で } \sigma(a) = a\}" />
                <p>を <InlineMath math="H" /> の<b>固定体（fixed field）</b>という。<InlineMath math="\sigma(a + b) = \sigma(a) + \sigma(b)" /> などから、<InlineMath math="K^H" /> は <InlineMath math="K" /> の部分体である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (固定体の計算)">
                <p>(1) 複素共役 <InlineMath math="c" /> について、<InlineMath math="\overline{z} = z" /> となる <InlineMath math="z" /> は実数なので、<InlineMath math="\mathbb{C}^{\{c\}} = \mathbb{R}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="K = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> と、Example 5.1-2 の <InlineMath math="\sigma" />（<InlineMath math="\sqrt{2} \mapsto -\sqrt{2}" />、<InlineMath math="\sqrt{3} \mapsto \sqrt{3}" />）を考える。<InlineMath math="\sigma(a + b\sqrt{2} + c\sqrt{3} + d\sqrt{6}) = a - b\sqrt{2} + c\sqrt{3} - d\sqrt{6}" /> なので、固定されるのは <InlineMath math="b = d = 0" /> の元であり、<InlineMath math="K^{\{\sigma\}} = \mathbb{Q}(\sqrt{3})" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                アルティンの定理を準備する前に、自己同型や準同型が「一次独立」であるという有用な補題を示しておきます。これは第 7 章のクンマー理論でも使います。
            </p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (デデキントの補題)">
                <p><InlineMath math="G" /> を群、<InlineMath math="K" /> を体とし、<InlineMath math="\chi_1, \ldots, \chi_n : G \to K^\times" /> を相異なる群準同型とする。<InlineMath math="c_1, \ldots, c_n \in K" /> がすべての <InlineMath math="g \in G" /> で <InlineMath math="c_1\chi_1(g) + \cdots + c_n\chi_n(g) = 0" /> を満たすなら、<InlineMath math="c_1 = \cdots = c_n = 0" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>結論が成り立たないとし、<InlineMath math="0" /> でない係数の個数が最小の関係 <InlineMath math="\displaystyle \sum_i c_i \chi_i = 0" /> をとる。番号を付け替えて <InlineMath math="c_1, \ldots, c_m \neq 0" />、それ以外は <InlineMath math="0" /> とする。<InlineMath math="\chi_i(g) \neq 0" /> なので <InlineMath math="m \geq 2" /> である。<InlineMath math="\chi_1 \neq \chi_2" /> より <InlineMath math="\chi_1(h) \neq \chi_2(h)" /> となる <InlineMath math="h \in G" /> がある。関係式に <InlineMath math="hg" /> を代入すると</p>
                <BlockMath math="\sum_{i=1}^{m} c_i \chi_i(h)\chi_i(g) = 0" />
                <p>であり、元の関係式を <InlineMath math="\chi_1(h)" /> 倍したものを引くと</p>
                <BlockMath math="\sum_{i=2}^{m} c_i\bigl(\chi_i(h) - \chi_1(h)\bigr)\chi_i(g) = 0" />
                <p>がすべての <InlineMath math="g" /> で成り立つ。<InlineMath math="i = 2" /> の係数は <InlineMath math="0" /> でなく、<InlineMath math="0" /> でない係数は <InlineMath math="m - 1" /> 個以下なので、最小性に反する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="G = \mathbb{Z}" /> の場合、補題はよく知られた行列式の性質と同じ内容になります。
            </p>

            <ContentBox type="example" title="Example 5.2-2 (デデキントの補題とヴァンデルモンド行列式)">
                <p>相異なる <InlineMath math="a_1, \ldots, a_n \in \mathbb{C}^\times" /> について、<InlineMath math="\chi_i(k) = a_i^k" /> は相異なる準同型 <InlineMath math="\mathbb{Z} \to \mathbb{C}^\times" /> である。補題より、<InlineMath math="\displaystyle \sum_i c_i a_i^k = 0" /> が <InlineMath math="k = 0, 1, 2, \ldots" /> で成り立てば <InlineMath math="c_i = 0" /> である。実際、<InlineMath math="k = 0, \ldots, n - 1" /> の <InlineMath math="n" /> 本の式だけで十分であり、それは係数行列（ヴァンデルモンド行列）の行列式</p>
                <BlockMath math="\det\bigl(a_i^{k}\bigr) = \prod_{i < j}(a_j - a_i) \neq 0" />
                <p>からも確かめられる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次がこの節の主定理です。有限群 <InlineMath math="H" /> の固定体の上で、<InlineMath math="K" /> は次数 <InlineMath math="|H|" /> のガロア拡大になります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (アルティンの定理)">
                <p><InlineMath math="H" /> を体 <InlineMath math="K" /> の自己同型からなる有限群とし、<InlineMath math="E = K^H" /> とする。このとき</p>
                <BlockMath math="[K : E] = |H|, \quad \mathrm{Aut}(K/E) = H" />
                <p>である。特に <InlineMath math="K/E" /> はガロア拡大で、<InlineMath math="\mathrm{Gal}(K/E) = H" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="H = \{\sigma_1 = \mathrm{id}, \sigma_2, \ldots, \sigma_n\}" /> とする。まず <InlineMath math="[K : E] \leq n" /> を示す。<InlineMath math="m > n" /> 個の元 <InlineMath math="\alpha_1, \ldots, \alpha_m \in K" /> をとり、<InlineMath math="K" /> 係数の連立一次方程式</p>
                <BlockMath math="\sum_{j=1}^{m} \sigma_i(\alpha_j)\, x_j = 0 \quad (i = 1, \ldots, n)" />
                <p>を考える。未知数の個数 <InlineMath math="m" /> が式の個数 <InlineMath math="n" /> より多いので、<InlineMath math="K^m" /> に自明でない解がある。<InlineMath math="0" /> でない成分の個数が最小の解 <InlineMath math="(x_j)" /> を選び、番号の付け替えと定数倍で <InlineMath math="x_1 = 1" /> とする。</p>
                <p className="mt-2"><InlineMath math="\tau \in H" /> を各式に施すと <InlineMath math="\displaystyle \sum_j (\tau\sigma_i)(\alpha_j)\,\tau(x_j) = 0" /> となる。<InlineMath math="i" /> が動くと <InlineMath math="\tau\sigma_i" /> は <InlineMath math="H" /> 全体を動くので、<InlineMath math="(\tau(x_j))" /> も同じ連立方程式の解である。差 <InlineMath math="(x_j - \tau(x_j))" /> は解で、第 1 成分が <InlineMath math="0" /> なので <InlineMath math="0" /> でない成分は <InlineMath math="(x_j)" /> より少ない。最小性からこの差は <InlineMath math="0" /> であり、<InlineMath math="\tau(x_j) = x_j" /> がすべての <InlineMath math="\tau \in H" /> で成り立つ。よって <InlineMath math="x_j \in E" /> である。<InlineMath math="\sigma_1 = \mathrm{id}" /> の式 <InlineMath math="\displaystyle \sum_j \alpha_j x_j = 0" /> は、<InlineMath math="\alpha_1, \ldots, \alpha_m" /> の <InlineMath math="E" /> 上の自明でない一次関係である。したがって <InlineMath math="E" /> 上一次独立な元は <InlineMath math="n" /> 個以下であり、<InlineMath math="[K : E] \leq n" /> である。</p>
                <p className="mt-2">次に、<InlineMath math="H" /> の元は <InlineMath math="E" /> を固定するので <InlineMath math="H \subset \mathrm{Aut}(K/E)" /> であり、Proposition 5.1-1 (3) より</p>
                <BlockMath math="n = |H| \leq |\mathrm{Aut}(K/E)| \leq [K : E] \leq n" />
                <p>である。すべて等号なので、<InlineMath math="[K : E] = n" /> かつ <InlineMath math="\mathrm{Aut}(K/E) = H" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                アルティンの定理を使うと、固定体を直接計算しなくても、その次数がわかります。有理関数体での例を見ます。
            </p>

            <ContentBox type="example" title="Example 5.2-3 (有理関数体の固定体)">
                <p><InlineMath math="K = \mathbb{C}(t)" /> とし、<InlineMath math="\rho(f(t)) = f(-t)" /> で定まる自己同型 <InlineMath math="\rho" />（<InlineMath math="\rho^2 = \mathrm{id}" />）と <InlineMath math="H = \{\mathrm{id}, \rho\}" /> を考える。<InlineMath math="t^2" /> は <InlineMath math="\rho" /> で固定されるので <InlineMath math="\mathbb{C}(t^2) \subset K^H" /> である。一方 <InlineMath math="t" /> は <InlineMath math="x^2 - t^2 \in \mathbb{C}(t^2)[x]" /> の根なので <InlineMath math="[K : \mathbb{C}(t^2)] \leq 2" /> である。アルティンの定理より <InlineMath math="[K : K^H] = 2" /> なので、</p>
                <BlockMath math="2 = [K : K^H] \leq [K : \mathbb{C}(t^2)] \leq 2" />
                <p>となり、<InlineMath math="K^H = \mathbb{C}(t^2)" /> である。言い換えると、偶関数である有理関数は <InlineMath math="t^2" /> の有理関数として書ける。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガロア拡大の特徴づけ</h2>

            <p className="leading-relaxed">
                アルティンの定理と、これまでに調べた正規性・分離性を組み合わせると、ガロア拡大は次のように特徴づけられます。
            </p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (ガロア拡大の同値条件)">
                <p>有限次拡大 <InlineMath math="K/F" /> について、次の 4 条件は同値である。</p>
                <p className="mt-2">(1) <InlineMath math="K/F" /> はガロア拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathrm{Aut}(K/F)" /> の固定体は <InlineMath math="F" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="K/F" /> は正規拡大かつ分離拡大である。</p>
                <p className="mt-2">(4) <InlineMath math="K" /> はある分離多項式 <InlineMath math="f \in F[x]" /> の <InlineMath math="F" /> 上の分解体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\Rightarrow" /> (2)：<InlineMath math="G = \mathrm{Aut}(K/F)" />、<InlineMath math="E = K^G" /> とすると <InlineMath math="F \subset E" /> である。アルティンの定理より <InlineMath math="[K : E] = |G| = [K : F]" /> なので、連鎖律より <InlineMath math="[E : F] = 1" />、<InlineMath math="E = F" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\Rightarrow" /> (3)：<InlineMath math="\alpha \in K" /> とし、<InlineMath math="G" />-軌道 <InlineMath math="\{\sigma(\alpha) \mid \sigma \in G\}" /> の相異なる元を <InlineMath math="\alpha_1 = \alpha, \ldots, \alpha_r" /> とする。<InlineMath math="\displaystyle g = \prod_{i}(x - \alpha_i)" /> とおくと、<InlineMath math="\sigma \in G" /> は軌道を置換するので、<InlineMath math="g" /> の係数は <InlineMath math="\sigma" /> で動かず、(2) より <InlineMath math="g \in F[x]" /> である。<InlineMath math="g(\alpha) = 0" /> より <InlineMath math="m = \mathrm{min}_F(\alpha)" /> は <InlineMath math="g" /> を割り切り、逆に各 <InlineMath math="\alpha_i = \sigma(\alpha)" /> は Proposition 5.1-1 (1) より <InlineMath math="m" /> の根なので、<InlineMath math="g" /> は <InlineMath math="m" /> を割り切る。よって <InlineMath math="m = g" /> であり、<InlineMath math="m" /> は <InlineMath math="K" /> で相異なる 1 次式の積に分解する。したがって <InlineMath math="K/F" /> は正規かつ分離的である。</p>
                <p className="mt-2">(3) <InlineMath math="\Rightarrow" /> (4)：<InlineMath math="K = F(\alpha_1, \ldots, \alpha_r)" /> と書き、<InlineMath math="\mathrm{min}_F(\alpha_i)" /> のうち相異なるものすべての積を <InlineMath math="f" /> とする。各因子は分離的で、正規性より <InlineMath math="K" /> で分解する。相異なるモニック既約多項式は共通根をもたない（Theorem 1.3-1 (3)）ので、<InlineMath math="f" /> は重根をもたない。<InlineMath math="K" /> は <InlineMath math="f" /> の根で生成されるので、<InlineMath math="f" /> の分解体である。</p>
                <p className="mt-2">(4) <InlineMath math="\Rightarrow" /> (1)：Proposition 5.1-2 である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                条件 (3)(4) を使うと、ガロア拡大かどうかを自己同型を数えずに判定できます。
            </p>

            <ContentBox type="example" title="Example 5.2-4 (ガロア拡大の判定)">
                <p>(1) <InlineMath math="\mathbb{F}_{q^n}" /> は分離多項式 <InlineMath math="x^{q^n} - x" /> の <InlineMath math="\mathbb{F}_q" /> 上の分解体なので、<InlineMath math="\mathbb{F}_{q^n}/\mathbb{F}_q" /> はガロア拡大であり、Theorem 4.3-2 より <InlineMath math="\mathrm{Gal}(\mathbb{F}_{q^n}/\mathbb{F}_q) \cong \mathbb{Z}/n\mathbb{Z}" /> である。</p>
                <p className="mt-2">(2) 標数 0 の体の有限次拡大は分離的なので、正規でありさえすればガロア拡大である。<InlineMath math="\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}" /> は正規でないのでガロア拡大でなく、<InlineMath math="\mathbb{Q}(\sqrt[3]{2}, \omega)/\mathbb{Q}" /> は正規なのでガロア拡大である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{F}_p(t^{1/p})/\mathbb{F}_p(t)" /> は <InlineMath math="x^p - t" /> の分解体なので正規だが、分離的でないのでガロア拡大でない。実際、自己同型は <InlineMath math="t^{1/p}" /> を <InlineMath math="x^p - t" /> のただ 1 つの根に移すしかなく、恒等写像だけである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                条件 (4) から、ガロア拡大の中間体についての重要な性質が従います。これは次節の基本定理の証明で使います。
            </p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (中間体上のガロア拡大)">
                <p><InlineMath math="K/F" /> がガロア拡大で <InlineMath math="E" /> がその中間体なら、<InlineMath math="K/E" /> もガロア拡大であり、<InlineMath math="K^{\mathrm{Gal}(K/E)} = E" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.2-2 (4) より、<InlineMath math="K" /> はある分離多項式 <InlineMath math="f \in F[x]" /> の <InlineMath math="F" /> 上の分解体である。<InlineMath math="f \in E[x]" /> とみなすと、<InlineMath math="K" /> は <InlineMath math="E" /> と <InlineMath math="f" /> の根で生成されるので、<InlineMath math="f" /> の <InlineMath math="E" /> 上の分解体でもある。<InlineMath math="f" /> は分離的なので、Theorem 5.2-2 より <InlineMath math="K/E" /> はガロア拡大で、(2) より <InlineMath math="K^{\mathrm{Gal}(K/E)} = E" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                中間体の下側の拡大 <InlineMath math="E/F" /> はガロア拡大とは限りません。
            </p>

            <ContentBox type="example" title={<span>Example 5.2-5 (<InlineMath math="\mathbb{Q}(\sqrt[3]{2}, \omega)" /> の中間体)</span>}>
                <p><InlineMath math="K = \mathbb{Q}(\sqrt[3]{2}, \omega)" />、<InlineMath math="E = \mathbb{Q}(\sqrt[3]{2})" /> とする。Corollary 5.2-1 より <InlineMath math="K/E" /> はガロア拡大で、<InlineMath math="[K : E] = 2" /> なので <InlineMath math="\mathrm{Gal}(K/E)" /> は位数 2 の群であり、Example 5.1-4 の <InlineMath math="\tau" />（複素共役）で生成される。実際 <InlineMath math="\tau" /> は <InlineMath math="\sqrt[3]{2}" /> を固定する。一方 <InlineMath math="E/\mathbb{Q}" /> はガロア拡大でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                最後に、無限次の拡大について触れておきます。
            </p>

            <ContentBox type="remark" title="無限次ガロア拡大">
                <p>ガロア拡大を「有限次で自己同型が拡大次数だけある」と定義しましたが、条件 (3)「正規かつ分離的」は無限次の代数拡大にも意味をもちます。たとえば <InlineMath math="\overline{\mathbb{F}_p}/\mathbb{F}_p" /> や <InlineMath math="\overline{\mathbb{Q}}/\mathbb{Q}" /> は正規かつ分離的な無限次拡大です。こうした拡大では、ガロア群に位相（クルル位相）を入れることで、本章の基本定理が「閉部分群と中間体の対応」として成り立ちます。これは 4-11 体論II で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>自己同型の集合 <InlineMath math="H" /> で動かない元の全体 <InlineMath math="K^H" /> を固定体という。</li>
                    <li>アルティンの定理：有限群 <InlineMath math="H" /> について <InlineMath math="[K : K^H] = |H|" /> かつ <InlineMath math="\mathrm{Gal}(K/K^H) = H" /> である。</li>
                    <li>有限次拡大について、ガロア拡大であること、<InlineMath math="K^{\mathrm{Aut}(K/F)} = F" />、正規かつ分離的であること、分離多項式の分解体であることは同値である。</li>
                    <li>ガロア拡大 <InlineMath math="K/F" /> の中間体 <InlineMath math="E" /> について、<InlineMath math="K/E" /> もガロア拡大である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
