import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_3_1 } from '../figures/Figures';

export default function FundamentalTheoremOfGaloisTheory() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                いよいよガロア理論の中心となる定理を述べます。ガロア拡大 <InlineMath math="K/F" /> の中間体全体と、ガロア群 <InlineMath math="G" /> の部分群全体が、包含関係を逆にする 1 対 1 対応で結ばれます。これにより、無限にありそうに見える「体の問題」を、有限群の部分群を調べるという「群の問題」に翻訳できます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ガロア対応</h2>

            <p className="leading-relaxed">
                中間体 <InlineMath math="E" /> には部分群 <InlineMath math="\mathrm{Gal}(K/E)" />（<InlineMath math="E" /> を固定する元の全体）が、部分群 <InlineMath math="H" /> には固定体 <InlineMath math="K^H" /> が対応します。前節までの結果から、この 2 つの対応は互いに逆写像になります。
            </p>

            <ContentBox type="theorem" title="Theorem 5.3-1 (ガロアの基本定理)">
                <p><InlineMath math="K/F" /> をガロア拡大とし、<InlineMath math="G = \mathrm{Gal}(K/F)" /> とする。<InlineMath math="G" /> の部分群全体の集合を <InlineMath math="\mathcal{S}" />、<InlineMath math="K/F" /> の中間体全体の集合を <InlineMath math="\mathcal{I}" /> とする。</p>
                <p className="mt-2">(1) 写像 <InlineMath math="\Phi : \mathcal{S} \to \mathcal{I}" />、<InlineMath math="H \mapsto K^H" /> と <InlineMath math="\Psi : \mathcal{I} \to \mathcal{S}" />、<InlineMath math="E \mapsto \mathrm{Gal}(K/E)" /> は互いに逆な全単射である。</p>
                <p className="mt-2">(2) <InlineMath math="H_1 \subset H_2 \iff K^{H_1} \supset K^{H_2}" /> である（包含関係が逆転する）。</p>
                <p className="mt-2">(3) 中間体 <InlineMath math="E" /> と <InlineMath math="H = \mathrm{Gal}(K/E)" /> について、</p>
                <BlockMath math="[K : E] = |H|, \quad [E : F] = [G : H]" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 部分群 <InlineMath math="H" /> について、アルティンの定理（Theorem 5.2-1）より <InlineMath math="\mathrm{Gal}(K/K^H) = H" />、すなわち <InlineMath math="\Psi(\Phi(H)) = H" /> である。中間体 <InlineMath math="E" /> について、Corollary 5.2-1 より <InlineMath math="K^{\mathrm{Gal}(K/E)} = E" />、すなわち <InlineMath math="\Phi(\Psi(E)) = E" /> である。よって <InlineMath math="\Phi" /> と <InlineMath math="\Psi" /> は互いに逆写像である。</p>
                <p className="mt-2">(2) <InlineMath math="H_1 \subset H_2" /> なら、<InlineMath math="H_2" /> のすべての元で固定される元は <InlineMath math="H_1" /> の元でも固定されるので <InlineMath math="K^{H_2} \subset K^{H_1}" /> である。逆に <InlineMath math="K^{H_1} \supset K^{H_2}" /> なら、<InlineMath math="K^{H_1}" /> を固定する元は <InlineMath math="K^{H_2}" /> も固定するので <InlineMath math="\mathrm{Gal}(K/K^{H_1}) \subset \mathrm{Gal}(K/K^{H_2})" /> であり、(1) より <InlineMath math="H_1 \subset H_2" /> である。</p>
                <p className="mt-2">(3) Corollary 5.2-1 より <InlineMath math="K/E" /> はガロア拡大なので <InlineMath math="[K : E] = |\mathrm{Gal}(K/E)| = |H|" /> である。連鎖律とラグランジュの定理より</p>
                <BlockMath math="[E : F] = \frac{[K : F]}{[K : E]} = \frac{|G|}{|H|} = [G : H]" />
                <p>である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                まず、ガロア群がアーベル群の場合の例です。部分群をすべて求めれば、中間体がすべて求まります。
            </p>

            <ContentBox type="example" title={<span>Example 5.3-1 (<InlineMath math="\mathbb{Q}(\sqrt{2}, \sqrt{3})" /> のガロア対応)</span>}>
                <p><InlineMath math="K = \mathbb{Q}(\sqrt{2}, \sqrt{3})" />、<InlineMath math="G = \{\mathrm{id}, \sigma, \tau, \sigma\tau\}" />（Example 5.1-2）とする。<InlineMath math="G" /> の部分群は <InlineMath math="\{\mathrm{id}\}" />、<InlineMath math="\langle\sigma\rangle" />、<InlineMath math="\langle\tau\rangle" />、<InlineMath math="\langle\sigma\tau\rangle" />、<InlineMath math="G" /> の 5 つである。<InlineMath math="\sigma" /> は <InlineMath math="\sqrt{3}" /> を、<InlineMath math="\tau" /> は <InlineMath math="\sqrt{2}" /> を、<InlineMath math="\sigma\tau" /> は <InlineMath math="\sqrt{6} = \sqrt{2}\sqrt{3}" />（<InlineMath math="(-\sqrt{2})(-\sqrt{3}) = \sqrt{6}" />）を固定する。位数 2 の部分群の固定体は <InlineMath math="\mathbb{Q}" /> 上次数 <InlineMath math="[G : H] = 2" /> なので、</p>
                <BlockMath math="\begin{aligned} \langle\sigma\rangle &\leftrightarrow \mathbb{Q}(\sqrt{3}), & \langle\tau\rangle &\leftrightarrow \mathbb{Q}(\sqrt{2}), \\ \langle\sigma\tau\rangle &\leftrightarrow \mathbb{Q}(\sqrt{6}) \end{aligned}" />
                <p>であり、<InlineMath math="\{\mathrm{id}\} \leftrightarrow K" />、<InlineMath math="G \leftrightarrow \mathbb{Q}" /> である。基本定理より、<InlineMath math="K/\mathbb{Q}" /> の中間体はこの 5 つしかない。たとえば <InlineMath math="\mathbb{Q}(\sqrt{2} + \sqrt{3})" /> はどの真部分体とも異なるので <InlineMath math="K" /> 自身である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次は、ガロア群が非可換な <InlineMath math="S_3" /> の場合です。
            </p>

            <ContentBox type="example" title={<span>Example 5.3-2 (<InlineMath math="\mathbb{Q}(\sqrt[3]{2}, \omega)" /> のガロア対応)</span>}>
                <p>Example 5.1-4 の記号で、<InlineMath math="G = \{\mathrm{id}, \sigma, \sigma^2, \tau, \sigma\tau, \sigma^2\tau\} \cong S_3" /> とする（<InlineMath math="\theta = \sqrt[3]{2}" />）。自明でない真部分群は <InlineMath math="\langle\sigma\rangle" />（位数 3）と、位数 2 の <InlineMath math="\langle\tau\rangle" />、<InlineMath math="\langle\sigma\tau\rangle" />、<InlineMath math="\langle\sigma^2\tau\rangle" /> である。</p>
                <p className="mt-2"><InlineMath math="\sigma" /> は <InlineMath math="\omega" /> を固定し、<InlineMath math="[G : \langle\sigma\rangle] = 2 = [\mathbb{Q}(\omega) : \mathbb{Q}]" /> なので <InlineMath math="\langle\sigma\rangle \leftrightarrow \mathbb{Q}(\omega)" /> である。<InlineMath math="\tau" /> は <InlineMath math="\theta" /> を固定する。<InlineMath math="\sigma\tau" />（先に <InlineMath math="\tau" />）について</p>
                <BlockMath math="\sigma\tau(\omega^2\theta) = \sigma(\omega\theta) = \omega^2\theta" />
                <p>であり、同様に <InlineMath math="\sigma^2\tau(\omega\theta) = \sigma^2(\omega^2\theta) = \omega\theta" /> である。次数 3 の体の比較から</p>
                <BlockMath math="\begin{aligned} \langle\tau\rangle &\leftrightarrow \mathbb{Q}(\theta), \\ \langle\sigma\tau\rangle &\leftrightarrow \mathbb{Q}(\omega^2\theta), \\ \langle\sigma^2\tau\rangle &\leftrightarrow \mathbb{Q}(\omega\theta) \end{aligned}" />
                <p>となる。こうして <InlineMath math="K/\mathbb{Q}" /> の中間体は <InlineMath math="\mathbb{Q}" />、<InlineMath math="\mathbb{Q}(\omega)" />、3 つの 3 次体、<InlineMath math="K" /> の 6 つに限ることがわかる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">対応の性質</h2>

            <p className="leading-relaxed">
                ガロア対応は、群の側の操作（共通部分、生成、共役）と体の側の操作を対応させます。2 つの中間体 <InlineMath math="E_1, E_2" /> を含む <InlineMath math="K" /> の最小の部分体を<b>合成体（compositum）</b>といい、<InlineMath math="E_1E_2" /> と書きます。
            </p>

            <ContentBox type="proposition" title="Proposition 5.3-1 (ガロア対応と群の操作)">
                <p><InlineMath math="K/F" /> をガロア拡大、<InlineMath math="G = \mathrm{Gal}(K/F)" /> とし、<InlineMath math="H, H_1, H_2" /> を <InlineMath math="G" /> の部分群とする。</p>
                <p className="mt-2">(1) <InlineMath math="K^{H_1 \cap H_2} = K^{H_1}K^{H_2}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="K^{\langle H_1, H_2 \rangle} = K^{H_1} \cap K^{H_2}" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\sigma \in G" /> について <InlineMath math="\sigma(K^H) = K^{\sigma H \sigma^{-1}}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E_i = K^{H_i}" /> とおく。Theorem 5.3-1 より <InlineMath math="\mathrm{Gal}(K/E_i) = H_i" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="\tau \in G" /> が <InlineMath math="E_1E_2" /> を固定することは、<InlineMath math="E_1" /> と <InlineMath math="E_2" /> をともに固定すること（固定される元の全体は体なので）、すなわち <InlineMath math="\tau \in H_1 \cap H_2" /> と同値である。よって <InlineMath math="\mathrm{Gal}(K/E_1E_2) = H_1 \cap H_2" /> であり、両辺の固定体をとると <InlineMath math="E_1E_2 = K^{H_1 \cap H_2}" /> である。</p>
                <p className="mt-2">(2) 元 <InlineMath math="a" /> を固定する <InlineMath math="G" /> の元全体は部分群なので、<InlineMath math="a" /> が <InlineMath math="H_1" /> と <InlineMath math="H_2" /> のすべての元で固定されることと、<InlineMath math="\langle H_1, H_2 \rangle" /> のすべての元で固定されることは同値である。</p>
                <p className="mt-2">(3) <InlineMath math="a \in K^H" /> とすると、<InlineMath math="h \in H" /> について <InlineMath math="(\sigma h \sigma^{-1})(\sigma(a)) = \sigma(h(a)) = \sigma(a)" /> なので <InlineMath math="\sigma(K^H) \subset K^{\sigma H \sigma^{-1}}" /> である。<InlineMath math="\sigma^{-1}" /> と <InlineMath math="\sigma H \sigma^{-1}" /> に同じ議論を適用すると逆の包含が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (3) は、共役な部分群には「共役な」中間体が対応することを意味します。
            </p>

            <ContentBox type="example" title="Example 5.3-3 (共役な部分群と共役な体)">
                <p>Example 5.3-2 で、<InlineMath math="\tau\sigma\tau = \sigma^{-1}" /> を使うと <InlineMath math="\sigma\tau\sigma^{-1} = \sigma \cdot \sigma\tau = \sigma^2\tau" /> なので、<InlineMath math="\sigma\langle\tau\rangle\sigma^{-1} = \langle\sigma^2\tau\rangle" /> である。Proposition 5.3-1 (3) より</p>
                <BlockMath math="\sigma(\mathbb{Q}(\theta)) = K^{\langle\sigma^2\tau\rangle} = \mathbb{Q}(\omega\theta)" />
                <p>となり、これは <InlineMath math="\sigma(\theta) = \omega\theta" /> と一致する。3 つの 3 次体 <InlineMath math="\mathbb{Q}(\theta)" />、<InlineMath math="\mathbb{Q}(\omega\theta)" />、<InlineMath math="\mathbb{Q}(\omega^2\theta)" /> は互いに共役で、位数 2 の 3 つの部分群が互いに共役であることに対応する。また (2) より、<InlineMath math="\langle\tau, \sigma\tau\rangle = G" /> なので <InlineMath math="\mathbb{Q}(\theta) \cap \mathbb{Q}(\omega^2\theta) = \mathbb{Q}" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.3-1" caption={<><InlineMath math="x^3-2" /> の 3 根 <InlineMath math="\theta,\omega\theta,\omega^2\theta" />。<InlineMath math="\sigma" /> は <InlineMath math="120^\circ" /> の回転、<InlineMath math="\tau" /> は複素共役である。</>}>
                <Fig5_3_1 />
            </Figure>

            <p className="leading-relaxed">
                基本定理から得られる副産物と、仮定の必要性について述べます。
            </p>

            <ContentBox type="remark" title="中間体の有限性と仮定の必要性">
                <p>有限群の部分群は有限個なので、ガロア拡大の中間体は有限個です。有限次分離拡大 <InlineMath math="K/F" /> は、正規閉包（§3.2 備考）をとればガロア拡大に含まれるので、その中間体も有限個です。シュタイニッツの定理（§2.4 備考）と合わせると、原始元定理の別証明が得られます。</p>
                <p className="mt-2">一方、ガロア拡大でない拡大では対応は成り立ちません。たとえば <InlineMath math="\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}" /> では <InlineMath math="\mathrm{Aut}" /> が自明群なので部分群は 1 つしかありませんが、中間体は <InlineMath math="\mathbb{Q}" /> と <InlineMath math="\mathbb{Q}(\sqrt[3]{2})" /> の 2 つです。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§5.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガロア拡大 <InlineMath math="K/F" /> の中間体と <InlineMath math="\mathrm{Gal}(K/F)" /> の部分群は、<InlineMath math="E \mapsto \mathrm{Gal}(K/E)" />、<InlineMath math="H \mapsto K^H" /> で 1 対 1 に対応する。</li>
                    <li>この対応は包含関係を逆にし、<InlineMath math="[K : E] = |H|" />、<InlineMath math="[E : F] = [G : H]" /> を満たす。</li>
                    <li>部分群の共通部分・生成は合成体・共通部分に、共役な部分群は共役な中間体に対応する。</li>
                    <li><InlineMath math="\mathbb{Q}(\sqrt{2}, \sqrt{3})" /> の中間体は 5 個、<InlineMath math="\mathbb{Q}(\sqrt[3]{2}, \omega)" /> の中間体は 6 個である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
