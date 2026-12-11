import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig6_2_1 } from '../figures/Figures';

export default function GaloisGroupOfCyclotomicFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                1 の原始 <InlineMath math="n" /> 乗根を添加した体を円分体といいます。§6.1 で示した円分多項式の既約性から、円分体のガロア群は <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^\times" /> という具体的なアーベル群になります。この節ではこの事実を示し、ガロア対応を使って円分体の部分体を調べます。特に、素数 <InlineMath math="p" /> の円分体に含まれる 2 次体を、ガウス和という具体的な数で表します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">円分体とそのガロア群</h2>

            <p className="leading-relaxed">
                以下、<InlineMath math="\zeta_n = e^{2\pi i/n}" /> とします。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (円分体)">
                <p><InlineMath math="\mathbb{Q}(\zeta_n)" /> を <InlineMath math="n" /> 次の<b>円分体（cyclotomic field）</b>という。<InlineMath math="x^n - 1" /> の根はすべて <InlineMath math="\zeta_n" /> の冪なので、<InlineMath math="\mathbb{Q}(\zeta_n)" /> は <InlineMath math="x^n - 1" /> の <InlineMath math="\mathbb{Q}" /> 上の分解体であり、<InlineMath math="\mathbb{Q}" /> 上のガロア拡大である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (小さな円分体)">
                <p>(1) <InlineMath math="\zeta_3 = \omega = (-1 + \sqrt{-3})/2" /> なので <InlineMath math="\mathbb{Q}(\zeta_3) = \mathbb{Q}(\sqrt{-3})" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\zeta_4 = i" /> なので <InlineMath math="\mathbb{Q}(\zeta_4) = \mathbb{Q}(i)" /> である。<InlineMath math="\zeta_6 = -\omega^2" /> なので <InlineMath math="\mathbb{Q}(\zeta_6) = \mathbb{Q}(\zeta_3)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="\zeta_8 = (1 + i)/\sqrt{2}" /> なので、Example 3.1-2 より <InlineMath math="\mathbb{Q}(\zeta_8) = \mathbb{Q}(i, \sqrt{2})" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ガロア群の元は <InlineMath math="\zeta_n" /> をどの原始 <InlineMath math="n" /> 乗根に移すかで決まり、その「指数」が群の構造を表します。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (円分体のガロア群)">
                <p><InlineMath math="[\mathbb{Q}(\zeta_n) : \mathbb{Q}] = \varphi(n)" /> であり、<InlineMath math="\gcd(a, n) = 1" /> となる <InlineMath math="a" /> に対して <InlineMath math="\sigma_a(\zeta_n) = \zeta_n^a" /> で定まる自己同型 <InlineMath math="\sigma_a" /> により、同型</p>
                <BlockMath math="(\mathbb{Z}/n\mathbb{Z})^\times \xrightarrow{\ \sim\ } \mathrm{Gal}(\mathbb{Q}(\zeta_n)/\mathbb{Q}), \quad a \mapsto \sigma_a" />
                <p>が得られる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K = \mathbb{Q}(\zeta_n)" />、<InlineMath math="G = \mathrm{Gal}(K/\mathbb{Q})" /> とする。Theorem 6.1-1 より <InlineMath math="\mathrm{min}_\mathbb{Q}(\zeta_n) = \Phi_n" /> なので、<InlineMath math="[K : \mathbb{Q}] = \deg \Phi_n = \varphi(n)" /> であり、<InlineMath math="K/\mathbb{Q}" /> はガロア拡大なので <InlineMath math="|G| = \varphi(n)" /> である。</p>
                <p className="mt-2"><InlineMath math="\sigma \in G" /> について、<InlineMath math="\sigma(\zeta_n)" /> は <InlineMath math="\Phi_n" /> の根、すなわち原始 <InlineMath math="n" /> 乗根なので、<InlineMath math="\sigma(\zeta_n) = \zeta_n^{a}" /> となる <InlineMath math="a \in (\mathbb{Z}/n\mathbb{Z})^\times" /> がただ 1 つ定まる。これを <InlineMath math="\chi(\sigma)" /> と書く。<InlineMath math="\sigma(\zeta_n) = \zeta_n^a" />、<InlineMath math="\tau(\zeta_n) = \zeta_n^b" /> なら</p>
                <BlockMath math="\sigma\tau(\zeta_n) = \sigma(\zeta_n)^b = \zeta_n^{ab}" />
                <p>なので <InlineMath math="\chi : G \to (\mathbb{Z}/n\mathbb{Z})^\times" /> は群準同型である。<InlineMath math="\sigma" /> は <InlineMath math="\sigma(\zeta_n)" /> で決まるので <InlineMath math="\chi" /> は単射であり、両辺の位数がともに <InlineMath math="\varphi(n)" /> なので全単射である。逆写像が <InlineMath math="a \mapsto \sigma_a" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="(\mathbb{Z}/n\mathbb{Z})^\times" /> の構造によって、円分体の部分体の様子が変わります。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (円分体のガロア群と部分体)">
                <p>(1) <InlineMath math="(\mathbb{Z}/8\mathbb{Z})^\times = \{1, 3, 5, 7\}" /> の元はすべて 2 乗すると <InlineMath math="1" /> になるので、<InlineMath math="\mathrm{Gal}(\mathbb{Q}(\zeta_8)/\mathbb{Q}) \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}" /> である。<InlineMath math="\zeta = \zeta_8" /> について、</p>
                <BlockMath math="\begin{aligned} \zeta + \zeta^7 &= \sqrt{2}, \\ \zeta + \zeta^3 &= \sqrt{2}\,i = \sqrt{-2}, \\ \zeta^2 &= i \end{aligned}" />
                <p>はそれぞれ <InlineMath math="\sigma_7" />、<InlineMath math="\sigma_3" />、<InlineMath math="\sigma_5" />（<InlineMath math="\sigma_5(\zeta) = -\zeta" />）で固定されるので、3 つの 2 次部分体は <InlineMath math="\mathbb{Q}(\sqrt{2})" />、<InlineMath math="\mathbb{Q}(\sqrt{-2})" />、<InlineMath math="\mathbb{Q}(i)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="(\mathbb{Z}/5\mathbb{Z})^\times" /> は <InlineMath math="2" /> で生成される位数 4 の巡回群なので、<InlineMath math="\mathrm{Gal}(\mathbb{Q}(\zeta_5)/\mathbb{Q})" /> は <InlineMath math="\sigma_2" /> で生成される巡回群であり、2 次部分体は <InlineMath math="\mathbb{Q}(\sqrt{5})" /> だけである（Example 5.5-5）。</p>
            </ContentBox>

            <Figure label="Figure 6.2-1" caption={<><InlineMath math="\mathbb{Q}(\zeta_8)" /> の部分体の束。3 つの 2 次部分体が、ガロア群の位数 2 の 3 つの部分群に対応する。</>}>
                <Fig6_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">2 次部分体とガウス和</h2>

            <p className="leading-relaxed">
                <InlineMath math="\mathbb{Q}(\zeta_5)" /> の 2 次部分体は <InlineMath math="\mathbb{Q}(\sqrt{5})" /> でした。一般の奇素数 <InlineMath math="p" /> について、<InlineMath math="\mathbb{Q}(\zeta_p)" /> の 2 次部分体を具体的に求めるために、平方剰余を使って次の数を定義します。
            </p>

            <ContentBox type="definition" title="Definition 6.2-2 (ルジャンドル記号とガウス和)">
                <p><InlineMath math="p" /> を奇素数とする。<InlineMath math="p" /> で割り切れない整数 <InlineMath math="a" /> について、<InlineMath math="a \equiv b^2 \pmod p" /> となる整数 <InlineMath math="b" /> があるとき（<InlineMath math="a" /> が法 <InlineMath math="p" /> の平方剰余のとき）<InlineMath math="\left(\frac{a}{p}\right) = 1" />、ないとき <InlineMath math="\left(\frac{a}{p}\right) = -1" /> と定め、これを<b>ルジャンドル記号（Legendre symbol）</b>という。さらに</p>
                <BlockMath math="g = \sum_{a=1}^{p-1} \left(\frac{a}{p}\right) \zeta_p^a" />
                <p>を<b>ガウス和（Gauss sum）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title={<span>Example 6.2-3 (<InlineMath math="p = 5" /> のガウス和)</span>}>
                <p>法 5 で <InlineMath math="1^2 = 1" />、<InlineMath math="2^2 = 4" />、<InlineMath math="3^2 = 4" />、<InlineMath math="4^2 = 1" /> なので、平方剰余は <InlineMath math="1, 4" />、そうでないものは <InlineMath math="2, 3" /> である。<InlineMath math="\zeta = \zeta_5" /> とすると</p>
                <BlockMath math="\begin{aligned} g &= \zeta - \zeta^2 - \zeta^3 + \zeta^4 \\ &= 2\cos 72^\circ - 2\cos 144^\circ \end{aligned}" />
                <p>である。<InlineMath math="2\cos 72^\circ = (\sqrt{5} - 1)/2" />、<InlineMath math="2\cos 144^\circ = -(\sqrt{5} + 1)/2" /> なので <InlineMath math="g = \sqrt{5}" />、<InlineMath math="g^2 = 5" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この計算は一般の奇素数でも成り立ち、ガウス和の 2 乗は <InlineMath math="\pm p" /> になります。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 6.2-1 (<InlineMath math="\mathbb{Q}(\zeta_p)" /> の 2 次部分体)</span>}>
                <p><InlineMath math="p" /> を奇素数とし、<InlineMath math="p^* = (-1)^{(p-1)/2}\,p" /> とおく。このとき <InlineMath math="g^2 = p^*" /> であり、<InlineMath math="\mathbb{Q}(\sqrt{p^*})" /> は <InlineMath math="\mathbb{Q}(\zeta_p)" /> のただ 1 つの 2 次部分体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（ルジャンドル記号の性質）<InlineMath math="\mathbb{F}_p^\times" /> は位数 <InlineMath math="p - 1" />（偶数）の巡回群なので、生成元 <InlineMath math="\gamma" /> をとると、平方剰余はちょうど <InlineMath math="\gamma" /> の偶数乗であり、<InlineMath math="a \equiv \gamma^k" /> なら <InlineMath math="\left(\frac{a}{p}\right) = (-1)^k" /> である。よってルジャンドル記号は乗法的で、<InlineMath math="1, \ldots, p - 1" /> のうち半数が <InlineMath math="1" />、半数が <InlineMath math="-1" /> なので <InlineMath math="\displaystyle \sum_{a=1}^{p-1} \left(\frac{a}{p}\right) = 0" /> である。また <InlineMath math="-1 \equiv \gamma^{(p-1)/2}" /> より <InlineMath math="\left(\frac{-1}{p}\right) = (-1)^{(p-1)/2}" /> である。</p>
                <p className="mt-2">（<InlineMath math="g^2" /> の計算）<InlineMath math="\zeta = \zeta_p" /> とする。<InlineMath math="\displaystyle g^2 = \sum_{a, b} \left(\frac{ab}{p}\right)\zeta^{a+b}" /> で、各 <InlineMath math="a" /> について <InlineMath math="b \equiv ac" /> と置き換えると（<InlineMath math="c" /> も <InlineMath math="1, \ldots, p - 1" /> を動く）、<InlineMath math="\left(\frac{a^2c}{p}\right) = \left(\frac{c}{p}\right)" /> より</p>
                <BlockMath math="g^2 = \sum_{c=1}^{p-1} \left(\frac{c}{p}\right) \sum_{a=1}^{p-1} \zeta^{a(1+c)}" />
                <p>である。内側の和は、<InlineMath math="c \equiv -1" /> なら <InlineMath math="p - 1" />、そうでなければ <InlineMath math="\zeta^{1+c}" /> が <InlineMath math="1" /> 以外の 1 の <InlineMath math="p" /> 乗根なので <InlineMath math="\Phi_p(\zeta^{1+c}) = 0" /> より <InlineMath math="-1" /> である。よって</p>
                <BlockMath math="\begin{aligned} g^2 &= \Bigl(\frac{-1}{p}\Bigr)(p - 1) - \sum_{c \neq -1}\Bigl(\frac{c}{p}\Bigr) \\ &= \Bigl(\frac{-1}{p}\Bigr)(p - 1) + \Bigl(\frac{-1}{p}\Bigr) = p^* \end{aligned}" />
                <p>である。</p>
                <p className="mt-2">（部分体）<InlineMath math="\pm g \in \mathbb{Q}(\zeta_p)" /> は <InlineMath math="p^*" /> の平方根で、<InlineMath math="p^*" /> は有理数の平方でないので、<InlineMath math="\mathbb{Q}(\sqrt{p^*})" /> は <InlineMath math="\mathbb{Q}(\zeta_p)" /> の 2 次部分体である。Theorem 6.2-1 よりガロア群は巡回群 <InlineMath math="\mathbb{F}_p^\times" /> と同型で、巡回群の指数 2 の部分群はただ 1 つなので、基本定理より 2 次部分体はただ 1 つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="p = 7" /> の場合に、部分体をすべて求めます。
            </p>

            <ContentBox type="example" title={<span>Example 6.2-4 (<InlineMath math="\mathbb{Q}(\zeta_7)" /> の部分体)</span>}>
                <p><InlineMath math="\mathrm{Gal}(\mathbb{Q}(\zeta_7)/\mathbb{Q}) \cong (\mathbb{Z}/7\mathbb{Z})^\times" /> は <InlineMath math="3" /> で生成される位数 6 の巡回群で、自明でない真部分群は位数 2 の <InlineMath math="\{1, 6\}" /> と位数 3 の <InlineMath math="\{1, 2, 4\}" /> である。</p>
                <p className="mt-2">(1) <InlineMath math="\{1, 2, 4\}" /> は平方剰余の全体で、固定体は 2 次体である。<InlineMath math="p^* = (-1)^3 \cdot 7 = -7" /> なので、Proposition 6.2-1 よりそれは <InlineMath math="\mathbb{Q}(\sqrt{-7})" /> である。実際 <InlineMath math="\eta = \zeta + \zeta^2 + \zeta^4" /> はこの部分群で固定され、<InlineMath math="\eta = (-1 + \sqrt{-7})/2" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\{1, 6\}" /> は複素共役 <InlineMath math="\sigma_6 = \sigma_{-1}" /> で、固定体は 3 次体 <InlineMath math="\mathbb{Q}(\zeta + \zeta^{-1}) = \mathbb{Q}(\cos(2\pi/7))" /> である。<InlineMath math="\cos(2\pi/7)" /> の最小多項式は <InlineMath math="8x^3 + 4x^2 - 4x - 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                円分体のガロア群はアーベル群でした。逆に、アーベル群をガロア群とする拡大について、深い定理が知られています。
            </p>

            <ContentBox type="remark" title="クロネッカー＝ウェーバーの定理">
                <p>ガロア群がアーベル群であるガロア拡大をアーベル拡大といいます。円分体の部分体はすべて <InlineMath math="\mathbb{Q}" /> のアーベル拡大です。逆に、<InlineMath math="\mathbb{Q}" /> の有限次アーベル拡大は必ずある円分体 <InlineMath math="\mathbb{Q}(\zeta_n)" /> に含まれる、というのがクロネッカー＝ウェーバーの定理です。たとえば任意の 2 次体 <InlineMath math="\mathbb{Q}(\sqrt{d})" /> は円分体に含まれますが、それは Proposition 6.2-1 と Example 6.2-2 から直接確かめられます。この定理は類体論の出発点であり、代数数論で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>円分体 <InlineMath math="\mathbb{Q}(\zeta_n)" /> は <InlineMath math="x^n - 1" /> の分解体で、<InlineMath math="[\mathbb{Q}(\zeta_n) : \mathbb{Q}] = \varphi(n)" /> である。</li>
                    <li><InlineMath math="\sigma_a(\zeta_n) = \zeta_n^a" /> により <InlineMath math="\mathrm{Gal}(\mathbb{Q}(\zeta_n)/\mathbb{Q}) \cong (\mathbb{Z}/n\mathbb{Z})^\times" /> である。</li>
                    <li>奇素数 <InlineMath math="p" /> について、ガウス和は <InlineMath math="g^2 = (-1)^{(p-1)/2}p" /> を満たし、<InlineMath math="\mathbb{Q}(\sqrt{p^*})" /> が <InlineMath math="\mathbb{Q}(\zeta_p)" /> のただ 1 つの 2 次部分体である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
