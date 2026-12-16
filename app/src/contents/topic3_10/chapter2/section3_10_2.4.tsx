import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimitiveElementTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Q}(\sqrt{2}, \sqrt{3})" /> は 2 つの元を添加して作った体ですが、Example 1.3-5 で見たように、1 つの元 <InlineMath math="\sqrt{2} + \sqrt{3}" /> だけでも生成されます。この節では、有限次の分離拡大はいつも 1 つの元で生成されることを示します（原始元定理）。単拡大は剰余環 <InlineMath math="F[x]/(m)" /> として完全に記述できるので、この定理は議論を大きく単純にします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原始元定理</h2>

            <p className="leading-relaxed">
                拡大全体を 1 つで生成する元に名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 2.4-1 (原始元)">
                <p>体の拡大 <InlineMath math="K/F" /> について、<InlineMath math="K = F(\gamma)" /> となる <InlineMath math="\gamma \in K" /> を <InlineMath math="K/F" /> の<b>原始元（primitive element）</b>という。原始元をもつことは、<InlineMath math="K/F" /> が単拡大であることにほかならない。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 2.4-1 (<InlineMath math="\mathbb{Q}(\sqrt{2}, \sqrt{3})" /> の原始元)</span>}>
                <p>Example 1.3-5 より <InlineMath math="\mathbb{Q}(\sqrt{2} + \sqrt{3}) = \mathbb{Q}(\sqrt{2}, \sqrt{3})" /> なので、<InlineMath math="\sqrt{2} + \sqrt{3}" /> は原始元である。一方 <InlineMath math="[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2 < 4" /> なので <InlineMath math="\sqrt{2}" /> は原始元でない。同様に <InlineMath math="\sqrt{3}" />、<InlineMath math="\sqrt{6}" /> も原始元でない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="\sqrt{2} + \sqrt{3}" /> のように、生成元の 1 次結合 <InlineMath math="\alpha + c\beta" /> を原始元の候補として考えるのが、証明の基本的なアイデアです。
            </p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (原始元定理)">
                <p><InlineMath math="F" /> を無限体とし、<InlineMath math="K = F(\alpha, \beta)" /> を有限次拡大とする。<InlineMath math="\beta" /> が <InlineMath math="F" /> 上分離的なら、有限個の例外を除くすべての <InlineMath math="c \in F" /> について</p>
                <BlockMath math="K = F(\alpha + c\beta)" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f = \mathrm{min}_F(\alpha)" />、<InlineMath math="h = \mathrm{min}_F(\beta)" /> とする。クロネッカーの構成（Proposition 1.3-1）を繰り返して、<InlineMath math="K" /> を含み <InlineMath math="fh" /> が 1 次式の積に分解する体 <InlineMath math="L" /> をとる。<InlineMath math="L" /> での <InlineMath math="f" /> の根を <InlineMath math="\alpha_1 = \alpha, \alpha_2, \ldots, \alpha_r" />、<InlineMath math="h" /> の根を <InlineMath math="\beta_1 = \beta, \beta_2, \ldots, \beta_s" /> とする。<InlineMath math="\beta" /> は分離的なので <InlineMath math="\beta_j" /> は相異なる。</p>
                <p className="mt-2"><InlineMath math="i" /> と <InlineMath math="j \neq 1" /> の各組について、方程式 <InlineMath math="\alpha_i + c\beta_j = \alpha + c\beta" /> を満たす <InlineMath math="c \in L" /> は <InlineMath math="c = (\alpha_i - \alpha)/(\beta - \beta_j)" /> の高々 1 つである。<InlineMath math="F" /> は無限体なので、これらの有限個の値と異なる <InlineMath math="c \in F" /> がとれる。そのような <InlineMath math="c" /> について <InlineMath math="\gamma = \alpha + c\beta" /> とおき、<InlineMath math="F(\gamma) = K" /> を示す。</p>
                <p className="mt-2"><InlineMath math="g(x) = f(\gamma - cx) \in F(\gamma)[x]" /> とおく。<InlineMath math="g(\beta) = f(\alpha) = 0" /> である。<InlineMath math="j \neq 1" /> なら、<InlineMath math="c" /> の選び方から <InlineMath math="\gamma - c\beta_j" /> はどの <InlineMath math="\alpha_i" /> とも異なるので、<InlineMath math="g(\beta_j) \neq 0" /> である。よって <InlineMath math="L" /> における <InlineMath math="g" /> と <InlineMath math="h" /> の共通根は <InlineMath math="\beta" /> だけであり、<InlineMath math="h" /> は重根をもたないので、<InlineMath math="L[x]" /> での最大公約数は <InlineMath math="x - \beta" /> である。</p>
                <p className="mt-2">一方、<InlineMath math="g, h \in F(\gamma)[x]" /> の <InlineMath math="F(\gamma)[x]" /> でのモニックな最大公約数 <InlineMath math="d" /> は、ベズーの等式 <InlineMath math="d = ug + vh" /> を満たす。<InlineMath math="L[x]" /> での最大公約数 <InlineMath math="d_L" /> は <InlineMath math="g, h" /> を割るので <InlineMath math="d" /> を割り、<InlineMath math="d" /> は <InlineMath math="g, h" /> の公約数なので <InlineMath math="d_L" /> を割る。よって <InlineMath math="d = d_L = x - \beta" /> であり、<InlineMath math="\beta \in F(\gamma)" /> である。すると <InlineMath math="\alpha = \gamma - c\beta \in F(\gamma)" /> となり、<InlineMath math="K = F(\alpha, \beta) \subset F(\gamma) \subset K" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な体で原始元とその最小多項式を求めてみます。
            </p>

            <ContentBox type="example" title={<span>Example 2.4-2 (<InlineMath math="\mathbb{Q}(\sqrt{2}, i)" /> の原始元)</span>}>
                <p><InlineMath math="\gamma = \sqrt{2} + i" /> とする。<InlineMath math="(\gamma - i)^2 = 2" /> を展開すると <InlineMath math="\gamma^2 - 2i\gamma - 1 = 2" /> なので</p>
                <BlockMath math="i = \frac{\gamma^2 - 3}{2\gamma} \in \mathbb{Q}(\gamma)" />
                <p>であり、<InlineMath math="\sqrt{2} = \gamma - i \in \mathbb{Q}(\gamma)" /> である。よって <InlineMath math="\mathbb{Q}(\gamma) = \mathbb{Q}(\sqrt{2}, i)" /> である。<InlineMath math="i \notin \mathbb{Q}(\sqrt{2}) \subset \mathbb{R}" /> なので <InlineMath math="[\mathbb{Q}(\sqrt{2}, i) : \mathbb{Q}] = 4" /> である。上の式から <InlineMath math="\gamma^2 - 3 = 2i\gamma" /> を 2 乗すると <InlineMath math="(\gamma^2 - 3)^2 = -4\gamma^2" />、すなわち</p>
                <BlockMath math="\gamma^4 - 2\gamma^2 + 9 = 0" />
                <p>であり、次数が一致するので <InlineMath math="\mathrm{min}_\mathbb{Q}(\gamma) = x^4 - 2x^2 + 9" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                定理を繰り返し使い、有限体の場合を別に扱うと、有限次分離拡大は常に単拡大であることがわかります。
            </p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (有限次分離拡大は単拡大)">
                <p>有限次分離拡大 <InlineMath math="K/F" /> は原始元をもつ。特に、標数 0 の体の有限次拡大と、有限体の有限次拡大は単拡大である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> が有限体なら <InlineMath math="K" /> も有限体であり、<InlineMath math="K^\times" /> は巡回群である（3-9 環論 の Corollary 11.4-2）。その生成元 <InlineMath math="\gamma" /> について、<InlineMath math="K" /> の <InlineMath math="0" /> でない元は <InlineMath math="\gamma" /> の冪なので <InlineMath math="K = F(\gamma)" /> である。</p>
                <p className="mt-2"><InlineMath math="F" /> が無限体なら、<InlineMath math="K" /> の <InlineMath math="F" />-基底 <InlineMath math="\alpha_1, \ldots, \alpha_n" /> をとると <InlineMath math="K = F(\alpha_1, \ldots, \alpha_n)" /> である。<InlineMath math="n" /> についての帰納法で示す。<InlineMath math="F(\alpha_1, \ldots, \alpha_{n-1}) = F(\gamma')" /> とすると、<InlineMath math="K = F(\gamma', \alpha_n)" /> で <InlineMath math="\alpha_n" /> は分離的なので、Theorem 2.4-1 より <InlineMath math="K = F(\gamma' + c\alpha_n)" /> となる <InlineMath math="c" /> がある。後半は Theorem 2.3-1 と Corollary 2.3-1 による。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                定理の証明の中の「除くべき <InlineMath math="c" />」を実際に計算すると、どの <InlineMath math="c" /> を選べばよいかがわかります。
            </p>

            <ContentBox type="example" title="Example 2.4-3 (原始元の選び方)">
                <p>(1) <InlineMath math="K = \mathbb{Q}(\sqrt[3]{2}, \omega)" />（<InlineMath math="\omega = e^{2\pi i/3}" />）で、<InlineMath math="\alpha = \sqrt[3]{2}" />、<InlineMath math="\beta = \omega" /> とする。<InlineMath math="\alpha" /> の共役は <InlineMath math="\sqrt[3]{2}\,\omega^k" />（<InlineMath math="k = 0, 1, 2" />）、<InlineMath math="\beta" /> の共役は <InlineMath math="\omega, \omega^2" /> である。除くべき <InlineMath math="c" /> は <InlineMath math="c = \sqrt[3]{2}(\omega^k - 1)/(\omega - \omega^2)" /> で、<InlineMath math="\omega - \omega^2 = \sqrt{3}\,i" /> を使うと</p>
                <BlockMath math="c = 0, \quad \sqrt[3]{2}\,\frac{1 + \sqrt{3}\,i}{2}, \quad \sqrt[3]{2}\,\frac{-1 + \sqrt{3}\,i}{2}" />
                <p>である。<InlineMath math="0" /> 以外は実数でないので、<InlineMath math="0" /> でない有理数 <InlineMath math="c" /> はすべて使える。特に <InlineMath math="K = \mathbb{Q}(\sqrt[3]{2} + \omega)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_8 = \mathbb{F}_2[x]/(x^3 + x + 1)" /> で <InlineMath math="\alpha = \bar{x}" /> とすると、<InlineMath math="\mathbb{F}_8^\times" /> は位数 7（素数）の巡回群なので、<InlineMath math="1" /> 以外の元はすべて生成元であり、<InlineMath math="\mathbb{F}_8 = \mathbb{F}_2(\alpha)" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">中間体の個数と原始元</h2>

            <p className="leading-relaxed">
                原始元の存在は、中間体の個数とも関係しています。中間体が有限個しかなければ、同じ論法で原始元が見つかります。
            </p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (中間体が有限個なら単拡大)">
                <p><InlineMath math="F" /> を無限体とし、<InlineMath math="K/F" /> を有限次拡大とする。<InlineMath math="K/F" /> の中間体が有限個しかないなら、<InlineMath math="K/F" /> は原始元をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="\alpha, \beta \in K" /> について <InlineMath math="F(\alpha, \beta)" /> が単拡大であることを示す。<InlineMath math="c \in F" /> ごとに中間体 <InlineMath math="F(\alpha + c\beta)" /> が定まる。<InlineMath math="F" /> は無限体で中間体は有限個なので、<InlineMath math="c \neq c'" /> で <InlineMath math="F(\alpha + c\beta) = F(\alpha + c'\beta) = E" /> となるものがある。すると <InlineMath math="(c - c')\beta = (\alpha + c\beta) - (\alpha + c'\beta) \in E" /> より <InlineMath math="\beta \in E" />、さらに <InlineMath math="\alpha \in E" /> である。よって <InlineMath math="F(\alpha, \beta) = E = F(\alpha + c\beta)" /> である。</p>
                <p className="mt-2"><InlineMath math="K = F(\alpha_1, \ldots, \alpha_n)" />（たとえば基底）と書き、この結果を <InlineMath math="F(\gamma', \alpha_k)" /> に繰り返し適用すれば、<InlineMath math="K" /> が単拡大であることがわかる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                分離性の仮定を外すと、原始元定理は成り立たなくなります。不完全体の上の典型的な例を見ます。
            </p>

            <ContentBox type="example" title="Example 2.4-4 (原始元をもたない拡大)">
                <p><InlineMath math="K = \mathbb{F}_p(s, t)" /> を 2 変数の有理関数体とし、<InlineMath math="F = \mathbb{F}_p(s^p, t^p)" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="[K : F] = p^2" /> である。<InlineMath math="s^p, t^p \in F" /> より <InlineMath math="K = F(s, t) = F[s, t]" /> は <InlineMath math="s^i t^j" />（<InlineMath math="0 \leq i, j < p" />）で張られる。<InlineMath math="\sum c_{ij} s^i t^j = 0" />（<InlineMath math="c_{ij} \in F" />）なら、分母を払って <InlineMath math="c_{ij} \in \mathbb{F}_p[s^p, t^p]" /> としてよく、<InlineMath math="c_{ij} s^i t^j" /> に現れる単項式 <InlineMath math="s^a t^b" /> は <InlineMath math="(a, b) \equiv (i, j) \pmod p" /> を満たすので、異なる <InlineMath math="(i, j)" /> の項は打ち消し合わない。よってすべての <InlineMath math="c_{ij}" /> が <InlineMath math="0" /> で、<InlineMath math="p^2" /> 個の <InlineMath math="s^i t^j" /> は基底である。</p>
                <p className="mt-2">(2) 任意の <InlineMath math="\gamma = u/v \in K" /> について、<InlineMath math="\gamma^p = u^p/v^p" /> であり、Proposition 2.3-1 より <InlineMath math="u^p, v^p \in \mathbb{F}_p[s^p, t^p]" /> なので <InlineMath math="\gamma^p \in F" /> である。よって <InlineMath math="\gamma" /> は <InlineMath math="x^p - \gamma^p \in F[x]" /> の根で、<InlineMath math="[F(\gamma) : F] \leq p < p^2" /> である。したがって <InlineMath math="K/F" /> は原始元をもたない。</p>
                <p className="mt-2">(3) <InlineMath math="F" /> は無限体なので、Proposition 2.4-1 より <InlineMath math="K/F" /> の中間体は無限個ある。実際、<InlineMath math="c \in F" /> ごとの中間体 <InlineMath math="F(s + ct)" /> は、証明と同じ論法によりすべて異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Proposition 2.4-1 の逆も成り立ちます。この同値性について述べておきます。
            </p>

            <ContentBox type="remark" title="シュタイニッツの定理">
                <p>有限次拡大 <InlineMath math="K/F" /> が原始元をもつことと、中間体が有限個しかないことは同値です（シュタイニッツの定理）。逆向きは、<InlineMath math="K = F(\gamma)" /> のとき中間体 <InlineMath math="E" /> が <InlineMath math="\mathrm{min}_E(\gamma)" /> の係数で生成されること、そして <InlineMath math="\mathrm{min}_E(\gamma)" /> が <InlineMath math="\mathrm{min}_F(\gamma)" /> の有限個のモニック約数のどれかであることから示されます。分離拡大の中間体が有限個であることは、第 5 章のガロアの基本定理からも従います（§5.3）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="K = F(\gamma)" /> となる <InlineMath math="\gamma" /> を原始元という。</li>
                    <li>原始元定理：<InlineMath math="F" /> が無限体で <InlineMath math="\beta" /> が分離的なら、有限個を除く <InlineMath math="c \in F" /> で <InlineMath math="F(\alpha, \beta) = F(\alpha + c\beta)" /> となる。</li>
                    <li>有限次分離拡大は単拡大である。標数 0 と有限体の有限次拡大は単拡大である。</li>
                    <li>中間体が有限個なら単拡大であり、<InlineMath math="\mathbb{F}_p(s, t)/\mathbb{F}_p(s^p, t^p)" /> は原始元をもたない非分離拡大の例である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
