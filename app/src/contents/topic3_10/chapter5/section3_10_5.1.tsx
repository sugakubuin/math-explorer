import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function GaloisExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                ガロア理論の基本的な考え方は、体の拡大 <InlineMath math="K/F" /> を、<InlineMath math="F" /> を動かさない <InlineMath math="K" /> の自己同型全体のなす群で調べることです。この節では拡大の自己同型群を定義し、その位数が拡大次数を超えないことを示します。位数が拡大次数にちょうど等しい「自己同型が最も多い」拡大を、ガロア拡大と呼びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">拡大の自己同型群</h2>

            <p className="leading-relaxed">
                基礎体の元を固定する自己同型だけを考えます。
            </p>

            <ContentBox type="definition" title="Definition 5.1-1 (拡大の自己同型群)">
                <p>体の拡大 <InlineMath math="K/F" /> について、体の自己同型 <InlineMath math="\sigma : K \to K" /> で、すべての <InlineMath math="a \in F" /> について <InlineMath math="\sigma(a) = a" /> となるものを <InlineMath math="K" /> の <InlineMath math="F" /><b>-自己同型</b>という。<InlineMath math="F" />-自己同型全体は写像の合成について群をなし、これを <InlineMath math="\mathrm{Aut}(K/F)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-1 (自己同型群の計算)">
                <p>(1) <InlineMath math="\sigma \in \mathrm{Aut}(\mathbb{C}/\mathbb{R})" /> について、<InlineMath math="\sigma(i)^2 = \sigma(i^2) = -1" /> なので <InlineMath math="\sigma(i) = \pm i" /> であり、<InlineMath math="\sigma(a + bi) = a + b\sigma(i)" /> となる。<InlineMath math="\sigma(i) = i" /> なら恒等写像、<InlineMath math="\sigma(i) = -i" /> なら複素共役である。よって <InlineMath math="\mathrm{Aut}(\mathbb{C}/\mathbb{R}) = \{\mathrm{id}, \text{複素共役}\}" /> で、位数 2 の群である。</p>
                <p className="mt-2">(2) <InlineMath math="\sigma \in \mathrm{Aut}(\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q})" /> について、<InlineMath math="\sigma(\sqrt[3]{2})^3 = 2" /> なので <InlineMath math="\sigma(\sqrt[3]{2})" /> は <InlineMath math="\mathbb{Q}(\sqrt[3]{2}) \subset \mathbb{R}" /> に属する 2 の 3 乗根であり、実数の 3 乗根は <InlineMath math="\sqrt[3]{2}" /> だけである。よって <InlineMath math="\sigma = \mathrm{id}" /> で、<InlineMath math="\mathrm{Aut}(\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q})" /> は自明な群である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例で使った論法を一般化すると、自己同型群の基本性質が得られます。特に (3) は、§3.1 の延長の個数の議論を「埋め込み」の個数に一般化して示します。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-1 (自己同型の基本性質)">
                <p><InlineMath math="K/F" /> を体の拡大とし、<InlineMath math="\sigma \in \mathrm{Aut}(K/F)" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="f \in F[x]" /> と <InlineMath math="f" /> の根 <InlineMath math="\alpha \in K" /> について、<InlineMath math="\sigma(\alpha)" /> も <InlineMath math="f" /> の根である。</p>
                <p className="mt-2">(2) <InlineMath math="K = F(\alpha_1, \ldots, \alpha_n)" /> なら、<InlineMath math="\sigma" /> は <InlineMath math="\sigma(\alpha_1), \ldots, \sigma(\alpha_n)" /> で決まる。</p>
                <p className="mt-2">(3) <InlineMath math="K/F" /> が有限次なら、<InlineMath math="|\mathrm{Aut}(K/F)| \leq [K : F]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="f = \sum c_k x^k" />（<InlineMath math="c_k \in F" />）とすると、<InlineMath math="\sigma(c_k) = c_k" /> なので <InlineMath math="f(\sigma(\alpha)) = \sum c_k \sigma(\alpha)^k = \sigma(f(\alpha)) = 0" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="K" /> の元は <InlineMath math="\alpha_i" /> の <InlineMath math="F" /> 係数の有理式で書け、<InlineMath math="\sigma" /> は和・積・商と <InlineMath math="F" /> の元を保つからである。</p>
                <p className="mt-2">(3) より一般に、次を <InlineMath math="[K : F]" /> についての帰納法で示す：「体の準同型 <InlineMath math="\sigma_0 : F \to L" /> を延長する体の準同型 <InlineMath math="K \to L" /> の個数は <InlineMath math="[K : F]" /> 以下である」。<InlineMath math="L = K" />、<InlineMath math="\sigma_0" /> を包含写像とすれば、<InlineMath math="F" />-自己同型はこのような延長なので (3) が従う。</p>
                <p className="mt-2"><InlineMath math="[K : F] = 1" /> なら延長は <InlineMath math="\sigma_0" /> だけである。<InlineMath math="[K : F] > 1" /> なら <InlineMath math="\alpha \in K \setminus F" /> をとり、<InlineMath math="p = \mathrm{min}_F(\alpha)" />、<InlineMath math="d = \deg p \geq 2" /> とする。延長 <InlineMath math="\tau" /> の <InlineMath math="F(\alpha)" /> への制限は、(1) と同じ計算により <InlineMath math="\tau(\alpha)" /> を <InlineMath math="\sigma_0 p" /> の <InlineMath math="L" /> 内の根に移し、<InlineMath math="\tau(\alpha)" /> で決まるので、高々 <InlineMath math="d" /> 通りである。そのそれぞれについて、<InlineMath math="K" /> への延長は帰納法の仮定より <InlineMath math="[K : F(\alpha)]" /> 通り以下なので、全体で <InlineMath math="d \cdot [K : F(\alpha)] = [K : F]" /> 通り以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (1)(2) を使うと、自己同型群は生成元の行き先の候補を調べて求められます。
            </p>

            <ContentBox type="example" title={<span>Example 5.1-2 (<InlineMath math="\mathrm{Aut}(\mathbb{Q}(\sqrt{2}, \sqrt{3})/\mathbb{Q})" />)</span>}>
                <p>Example 3.1-4 より、<InlineMath math="K = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> の <InlineMath math="\mathbb{Q}" />-自己同型は、<InlineMath math="\sqrt{2} \mapsto \pm\sqrt{2}" />、<InlineMath math="\sqrt{3} \mapsto \pm\sqrt{3}" /> の 4 つである。<InlineMath math="\sigma" />（<InlineMath math="\sqrt{2} \mapsto -\sqrt{2}" />、<InlineMath math="\sqrt{3} \mapsto \sqrt{3}" />）と <InlineMath math="\tau" />（<InlineMath math="\sqrt{2} \mapsto \sqrt{2}" />、<InlineMath math="\sqrt{3} \mapsto -\sqrt{3}" />）とおくと、4 つの元は <InlineMath math="\mathrm{id}, \sigma, \tau, \sigma\tau" /> であり、どれも 2 乗すると生成元を固定するので恒等写像になる。よって</p>
                <BlockMath math="\mathrm{Aut}(K/\mathbb{Q}) \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" />
                <p>（クラインの四元群）であり、位数は <InlineMath math="[K : \mathbb{Q}] = 4" /> に等しい。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガロア拡大</h2>

            <p className="leading-relaxed">
                Proposition 5.1-1 (3) の不等式で等号が成り立つ拡大が、ガロア理論の主役です。
            </p>

            <ContentBox type="definition" title="Definition 5.1-2 (ガロア拡大とガロア群)">
                <p>有限次拡大 <InlineMath math="K/F" /> で <InlineMath math="|\mathrm{Aut}(K/F)| = [K : F]" /> となるものを<b>ガロア拡大（Galois extension）</b>という。このとき <InlineMath math="\mathrm{Aut}(K/F)" /> を <InlineMath math="K/F" /> の<b>ガロア群（Galois group）</b>といい、<InlineMath math="\mathrm{Gal}(K/F)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.1-3 (ガロア拡大とそうでない拡大)">
                <p>(1) <InlineMath math="\mathbb{C}/\mathbb{R}" /> は <InlineMath math="|\mathrm{Aut}| = 2 = [\mathbb{C} : \mathbb{R}]" /> なのでガロア拡大である。<InlineMath math="\mathbb{Q}(\sqrt{2})/\mathbb{Q}" /> も、<InlineMath math="a + b\sqrt{2} \mapsto a - b\sqrt{2}" /> と恒等写像の 2 つの自己同型をもつのでガロア拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{Q}(\sqrt{2}, \sqrt{3})/\mathbb{Q}" /> は Example 5.1-2 よりガロア拡大である。</p>
                <p className="mt-2">(3) <InlineMath math="\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}" /> は <InlineMath math="|\mathrm{Aut}| = 1 < 3" /> なのでガロア拡大でない。<InlineMath math="x^3 - 2" /> の他の根がこの体にないため、根を入れ替える自己同型が作れないのである。</p>
            </ContentBox>

            <p className="leading-relaxed">
                §3.1 の延長の個数の定理から、分離多項式の分解体はガロア拡大であることがただちにわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 5.1-2 (分離多項式の分解体はガロア拡大)">
                <p><InlineMath math="K" /> が分離多項式 <InlineMath math="f \in F[x]" /> の <InlineMath math="F" /> 上の分解体なら、<InlineMath math="K/F" /> はガロア拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 3.1-2 (2) を <InlineMath math="F' = F" />、<InlineMath math="\sigma = \mathrm{id}" />、<InlineMath math="K' = K" /> に適用すると、恒等写像を延長する同型 <InlineMath math="K \to K" />、すなわち <InlineMath math="F" />-自己同型は、ちょうど <InlineMath math="[K : F]" /> 個ある。よって <InlineMath math="|\mathrm{Aut}(K/F)| = [K : F]" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="x^3 - 2" /> の分解体のガロア群を求めます。これは非可換なガロア群の最も簡単な例です。
            </p>

            <ContentBox type="example" title={<span>Example 5.1-4 (<InlineMath math="x^3 - 2" /> のガロア群)</span>}>
                <p><InlineMath math="\theta = \sqrt[3]{2}" />、<InlineMath math="K = \mathbb{Q}(\theta, \omega)" /> とする。<InlineMath math="K" /> は分離多項式 <InlineMath math="x^3 - 2" /> の分解体で <InlineMath math="[K : \mathbb{Q}] = 6" />（Example 3.1-1）なので、Proposition 5.1-2 より <InlineMath math="G = \mathrm{Gal}(K/\mathbb{Q})" /> は位数 6 の群である。<InlineMath math="G" /> の元は 3 つの根 <InlineMath math="\theta, \omega\theta, \omega^2\theta" /> を置換し、Proposition 5.1-1 (2) より根の行き先で決まるので、<InlineMath math="G" /> は <InlineMath math="S_3" /> の部分群とみなせる。位数が等しいので <InlineMath math="G \cong S_3" /> である。具体的には</p>
                <BlockMath math="\begin{aligned} \sigma &: \theta \mapsto \omega\theta, \ \omega \mapsto \omega, \\ \tau &: \theta \mapsto \theta, \ \omega \mapsto \omega^2 \end{aligned}" />
                <p>（<InlineMath math="\tau" /> は複素共役の制限）が生成元で、<InlineMath math="\sigma^3 = \tau^2 = \mathrm{id}" />、<InlineMath math="\tau\sigma\tau = \sigma^{-1}" /> を満たす。<InlineMath math="\sigma" /> は根を巡回させ、<InlineMath math="\tau" /> は 2 つの虚根を入れ替える。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この例のように、ガロア群は根の置換として捉えられます。
            </p>

            <ContentBox type="remark" title="根の置換としてのガロア群">
                <p><InlineMath math="K" /> が多項式 <InlineMath math="f" /> の分解体で、<InlineMath math="f" /> の相異なる根が <InlineMath math="\alpha_1, \ldots, \alpha_n" /> なら、Proposition 5.1-1 により、<InlineMath math="\mathrm{Gal}(K/F)" /> の各元は根の集合の置換を引き起こし、その置換で決まります。こうしてガロア群は対称群 <InlineMath math="S_n" /> の部分群とみなせます。ガロア自身は、ガロア群を「根の間の有理的な関係をすべて保つ置換の全体」として導入しました。たとえば <InlineMath math="x^3 - 2" /> の根の間には <InlineMath math="\alpha_2/\alpha_1 = \alpha_3/\alpha_2" />（<InlineMath math="= \omega" />）のような関係がありますが、<InlineMath math="S_3" /> の全体がこれと両立することが、ガロア群が <InlineMath math="S_3" /> 全体になることに対応しています。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§5.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="F" /> を固定する <InlineMath math="K" /> の自己同型全体 <InlineMath math="\mathrm{Aut}(K/F)" /> は群をなし、その元は多項式の根を根に移す。</li>
                    <li>有限次拡大では <InlineMath math="|\mathrm{Aut}(K/F)| \leq [K : F]" /> である。</li>
                    <li>等号が成り立つ有限次拡大をガロア拡大といい、<InlineMath math="\mathrm{Gal}(K/F)" /> をガロア群という。</li>
                    <li>分離多項式の分解体はガロア拡大であり、たとえば <InlineMath math="\mathrm{Gal}(\mathbb{Q}(\sqrt[3]{2}, \omega)/\mathbb{Q}) \cong S_3" /> である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
