import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421cc } from '../figures/Figures';

export default function ProofTheoreticOrdinals() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">理論の強さは、どう測ればよいでしょうか。定理の集合の包含関係で比べることもできますが、順序数を使うと、もっと細かい一本の物差しが得られます。理論がどの長さの超限帰納法まで証明できるか、を測るのです。</p>

            <p className="leading-relaxed">ペアノ算術の場合、その限界は <InlineMath math="\varepsilon_0" /> という順序数です。この節では、この順序数を定義し、限界の下側、つまり PA が証明できる帰納法の範囲を示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">順序数のべきと標準形</h2>

            <p className="leading-relaxed">順序数の和と積は、順序型の操作として定義されました。べきは超限再帰で定めます。</p>

            <ContentBox type="definition" title="Definition 6.3-1 (順序数のべき)">
                <p>順序数 <InlineMath math="\alpha" /> に対し、<InlineMath math="\omega^{\alpha}" /> を超限再帰で次のように定める。<InlineMath math="\lambda" /> は極限順序数である。</p>
                <BlockMath math="\begin{aligned} \omega^{0} &= 1, \\ \omega^{\alpha+1} &= \omega^{\alpha} \cdot \omega, \\ \omega^{\lambda} &= \sup_{\alpha < \lambda} \omega^{\alpha} \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-1 (小さいべき)">
                <p><InlineMath math="\omega^{1} = \omega" />、<InlineMath math="\omega^{2} = \omega \cdot \omega" /> であり、<InlineMath math="\displaystyle \omega^{\omega} = \sup_n \omega^{n}" /> である。指数が大きいほど値も真に大きくなる。</p>
            </ContentBox>

            <p className="leading-relaxed">このべきを使うと、どの順序数も、十進法のように一通りに書き表せます。</p>

            <ContentBox type="theorem" title="Theorem 6.3-1 (カントールの標準形)">
                <p><InlineMath math="0" /> でない順序数 <InlineMath math="\gamma" /> は、<InlineMath math="\beta_1 \geq \dots \geq \beta_k" /> をみたす指数により、次の形に一意に書ける。これを<b>カントールの標準形</b>（Cantor normal form）という。</p>
                <BlockMath math="\gamma = \omega^{\beta_1} + \dots + \omega^{\beta_k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\omega^{\beta} \leq \gamma" /> となる最大の <InlineMath math="\beta" /> がある。<InlineMath math="\omega^{\beta}" /> は <InlineMath math="\beta" /> について連続で真に増加し、<InlineMath math="\omega^{\gamma+1} > \gamma" /> だからである。<InlineMath math="\gamma < \omega^{\beta+1} = \omega^{\beta} \cdot \omega" /> なので、<InlineMath math="\gamma = \omega^{\beta} \cdot m + \rho" />（<InlineMath math="m" /> は正の整数、<InlineMath math="\rho < \omega^{\beta}" />）と書ける。<InlineMath math="\rho < \gamma" /> だから、<InlineMath math="\gamma" /> に関する超限帰納法で <InlineMath math="\rho" /> の標準形があり、その指数は <InlineMath math="\beta" /> より小さいので、全体の標準形が得られる。</p>
                <p className="mt-2">一意性を示す。指数が <InlineMath math="\beta_1" /> 以下の有限個の和は、<InlineMath math="\omega^{\beta_1}" /> 以上で <InlineMath math="\omega^{\beta_1+1}" /> より小さい。よって <InlineMath math="\beta_1" /> は <InlineMath math="\gamma" /> で決まる。整列順序の順序型を比べれば、<InlineMath math="\alpha + \delta = \alpha + \delta'" /> から <InlineMath math="\delta = \delta'" /> が従うので、残りの項にも同じ議論を繰り返せる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理の表示を、具体的な順序数で確かめます。</p>

            <ContentBox type="example" title="Example 6.3-2 (標準形の例)">
                <p><InlineMath math="3 = \omega^0 + \omega^0 + \omega^0" />、<InlineMath math="\omega \cdot 2 + 1 = \omega^1 + \omega^1 + \omega^0" /> である。<InlineMath math="\omega^\omega + \omega^3 \cdot 2" /> も標準形である。指数 <InlineMath math="\beta_i" /> が <InlineMath math="\gamma" /> より小さければ、指数も再び標準形で書ける。</p>
            </ContentBox>

            <p className="leading-relaxed">指数が自分自身に一致する最初の順序数が、ちょうど限界になります。</p>

            <ContentBox type="definition" title="Definition 6.3-2 (イプシロンゼロ)">
                <p><InlineMath math="\omega_0 = \omega" />、<InlineMath math="\omega_{n+1} = \omega^{\omega_n}" /> とし、次の順序数を<b>イプシロンゼロ</b>（epsilon zero、<InlineMath math="\varepsilon_0" />）という。</p>
                <BlockMath math="\varepsilon_0 = \sup_{n} \omega_n" />
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-3 (不動点であること)">
                <p><InlineMath math="\displaystyle \omega^{\varepsilon_0} = \sup_n \omega^{\omega_n} = \sup_n \omega_{n+1} = \varepsilon_0" /> である。逆に <InlineMath math="\omega^{\alpha} = \alpha" /> なら <InlineMath math="\alpha \geq \omega" /> で、帰納法により <InlineMath math="\alpha \geq \omega_n" /> がすべての <InlineMath math="n" /> で成り立つので <InlineMath math="\alpha \geq \varepsilon_0" /> である。よって <InlineMath math="\alpha \lt \varepsilon_0" /> の標準形の指数は、すべて <InlineMath math="\alpha" /> より小さい。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="\varepsilon_0" /> より小さい順序数は、有限の木として表せます。指数の中も再帰的に標準形にすると、有限の記号列になります。</p>

            <ContentBox type="proposition" title="Proposition 6.3-1 (順序数の表記)">
                <p><InlineMath math="\varepsilon_0" /> より小さい順序数は自然数で符号化でき、その大小関係と、和と <InlineMath math="\omega" /> のべきは原始再帰的になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha \lt \varepsilon_0" /> の標準形 <InlineMath math="\omega^{\beta_1} + \dots + \omega^{\beta_k}" /> を、指数の符号の列 <InlineMath math="\langle \ulcorner \beta_1 \urcorner, \dots, \ulcorner \beta_k \urcorner \rangle" /> で表す。指数は <InlineMath math="\alpha" /> より小さいので、この定義は再帰的に閉じる。<InlineMath math="0" /> は空列である。大小は、列を左から比べ、指数の大小を再帰的に使って定まる。どれも列の操作と累積帰納法なので、原始再帰的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">次の例で、この順序数が自分自身のべきに等しいことを確かめます。</p>

            <ContentBox type="example" title="Example 6.3-4 (木による表示)">
                <p><InlineMath math="\omega^{\omega} + 1" /> は、根の2つの子をもつ木で表せる。1つ目の子は指数 <InlineMath math="\omega" /> を表す部分木、2つ目は指数 <InlineMath math="0" /> を表す葉である。</p>
            </ContentBox>

            <Figure label="Figure 6.3-1" caption={<><InlineMath math="\varepsilon_0" /> 未満の順序数は有限の根付き木として表される</>}>
                <Fig421cc />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">超限帰納法と証明論的順序数</h2>

            <p className="leading-relaxed">順序を算術の中で扱えるようになったので、帰納法を述べられます。</p>

            <ContentBox type="definition" title="Definition 6.3-3 (超限帰納法の式と証明論的順序数)">
                <p>原始再帰的な順序 <InlineMath math="\prec" /> と式 <InlineMath math="\varphi" /> に対し、<InlineMath math="\mathrm{Prog}(\varphi)" /> を <InlineMath math="\forall x \, (\forall y \prec x \, \varphi(y) \to \varphi(x))" /> とし、次の式を <InlineMath math="\alpha" /> までの<b>超限帰納法</b>という。</p>
                <BlockMath math="\mathrm{Prog}(\varphi) \to \forall x \prec \alpha \, \varphi(x)" />
                <p className="mt-2">すべての <InlineMath math="\varphi" /> についてこの式を理論 <InlineMath math="T" /> が証明する <InlineMath math="\alpha" /> の上限を、<InlineMath math="T" /> の<b>証明論的順序数</b>（proof-theoretic ordinal）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.3-5 (通常の帰納法)">
                <p><InlineMath math="\prec" /> が自然数の順序で <InlineMath math="\alpha = \omega" /> の場合は、PA の帰納法の公理図式から証明できる。</p>
            </ContentBox>

            <p className="leading-relaxed">表記と帰納法の式がそろったので、PA が到達できる範囲を示します。</p>

            <ContentBox type="theorem" title="Theorem 6.3-2 (PAの超限帰納法)">
                <p><InlineMath math="n \in \mathbb{N}" /> と任意の式 <InlineMath math="\varphi" /> について、PA は <InlineMath math="\omega_n" /> までの超限帰納法を証明する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>式 <InlineMath math="\varphi" /> に対し、次の<b>跳躍</b>の式 <InlineMath math="J\varphi(\alpha)" /> を考える。「すべての <InlineMath math="\beta" /> について、<InlineMath math="\beta" /> より前のすべてで <InlineMath math="\varphi" /> ならば、<InlineMath math="\beta + \omega^{\alpha}" /> より前のすべてで <InlineMath math="\varphi" />」。</p>
                <p className="mt-2">PA で <InlineMath math="\mathrm{Prog}(\varphi) \to \mathrm{Prog}(J\varphi)" /> が示せる。<InlineMath math="\alpha" /> より前のすべてで <InlineMath math="J\varphi" /> が成り立つとする。<InlineMath math="\alpha = 0" /> なら <InlineMath math="\mathrm{Prog}(\varphi)" /> により <InlineMath math="\beta + 1" /> までが従う。<InlineMath math="\alpha = \alpha' + 1" /> なら、<InlineMath math="\beta + \omega^{\alpha' + 1}" /> より前の順序数は、ある <InlineMath math="m" /> で <InlineMath math="\beta + \omega^{\alpha'} \cdot m" /> より前にある。<InlineMath math="m" /> の帰納法で、<InlineMath math="J\varphi(\alpha')" /> を1回ずつ使って進む。<InlineMath math="\alpha" /> が極限なら、<InlineMath math="\beta + \omega^{\alpha}" /> より前の順序数は、ある <InlineMath math="\alpha' \lt \alpha" /> で <InlineMath math="\beta + \omega^{\alpha'}" /> より前にある。</p>
                <p className="mt-2">これにより、<InlineMath math="J\varphi" /> について <InlineMath math="\alpha" /> まで帰納法が使えれば、<InlineMath math="\beta = 0" /> と置いて <InlineMath math="\omega^{\alpha}" /> までの <InlineMath math="\varphi" /> の帰納法が得られる。<InlineMath math="\omega" /> までは数学的帰納法である。<InlineMath math="n" /> の帰納法で、各式の跳躍を使って <InlineMath math="\omega_n" /> まで到達する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">跳躍を使うと、式の複雑さと順序数がどう交換されるかが見えます。</p>

            <ContentBox type="example" title="Example 6.3-6 (1回の跳躍)">
                <p><InlineMath math="\varphi" /> の <InlineMath math="\omega^{\omega}" /> までの帰納法は、<InlineMath math="J\varphi" /> の <InlineMath math="\omega" /> までの帰納法（数学的帰納法）から得られる。跳躍の式は <InlineMath math="\varphi" /> より量化子が1段深い。帰納法を使う式の複雑さが、到達できる順序数を決めている。</p>
            </ContentBox>

            <p className="leading-relaxed">順序数で測る方法は、他の理論にも適用できます。</p>

            <ContentBox type="remark" title="強さを測る物差し">
                <p><InlineMath math="\mathrm{Q}" /> に <InlineMath math="\Delta_0" /> の帰納法を加えた体系の順序数は <InlineMath math="\omega^3" />、原始再帰算術は <InlineMath math="\omega^\omega" /> で、PA は <InlineMath math="\varepsilon_0" /> です。より強い2階算術の体系には、もっと大きく複雑な順序数が対応します。順序数解析は、今も研究の進む分野です。</p>
            </ContentBox>

            <p className="leading-relaxed">順序数と帰納法の関係をまとめます。</p>

            <p className="leading-relaxed">順序数の標準形を使うと、超限帰納法を自然数の上の命題として述べられます。その命題が算術でどこまで証明できるかが、理論の強さを表します。次の節では、ちょうどこの限界の順序数で無矛盾性が示せることを見ます。</p>

            <ContentBox type="note" title="§6.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\varepsilon_0" /> は、<InlineMath math="\omega, \omega^{\omega}, \dots" /> の上限で、<InlineMath math="\omega^{\alpha} = \alpha" /> をみたす最小の順序数である。</li>
                    <li><InlineMath math="\varepsilon_0" /> より小さい順序数は自然数で表せて、順序は原始再帰的になる。</li>
                    <li>PA は、<InlineMath math="\varepsilon_0" /> より小さい任意の順序数までの超限帰納法を証明する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
