import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1 } from '../figures/Figures';

export default function AlgebraicClosureOfFiniteField() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">有限体の代数閉包は、有限体を順に大きくしていくだけで作れます。有限体の拡大は次数ごとに 1 つしかないので、構造がとても単純です。</p>

            <p className="leading-relaxed">そのためガロア群も完全に記述できます。この節では、第4章の無限次ガロア理論の、最初の大きな例を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">代数閉包の構造</h2>

            <ContentBox type="theorem" title="Theorem 5.2-1 (有限体の代数閉包)">
                <p><InlineMath math="\overline{\mathbb{F}_q}" /> を <InlineMath math="\mathbb{F}_q" /> の代数閉包とし、その中の <InlineMath math="q^n" /> 元の部分体を <InlineMath math="\mathbb{F}_{q^n}" /> とする。このとき次が成り立つ。</p>
                <BlockMath math="\overline{\mathbb{F}_q} = \bigcup_{n \geq 1} \mathbb{F}_{q^n}" />
                <p className="mt-2">特に <InlineMath math="\overline{\mathbb{F}_q}" /> は可算無限体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha \in \overline{\mathbb{F}_q}" /> は代数的なので、<InlineMath math="[\mathbb{F}_q(\alpha) : \mathbb{F}_q] = n" /> は有限で、<InlineMath math="\mathbb{F}_q(\alpha)" /> は <InlineMath math="q^n" /> 元の体 <InlineMath math="\mathbb{F}_{q^n}" /> である。可算個の有限集合の合併は可算で、任意の大きさの有限体を含むので無限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限体の間の包含関係は、拡大次数の整除関係と対応します。つまり、体の塔の形は、整数の割り切れ方の形そのものです。</p>

            <ContentBox type="example" title="Example 5.2-1 (2 元体の塔)">
                <p><InlineMath math="\mathbb{F}_{2^m} \subset \mathbb{F}_{2^n}" /> は <InlineMath math="m \mid n" /> と同値である。<InlineMath math="\mathbb{F}_4" /> は <InlineMath math="\mathbb{F}_8" /> に含まれない。<InlineMath math="n!" /> 乗の体の列は単調増大で、<InlineMath math="\displaystyle \overline{\mathbb{F}_2} = \bigcup_n \mathbb{F}_{2^{n!}}" /> となる。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<><InlineMath math="\mathbb{F}_{2^{12}}" /> の部分体の包含関係。<InlineMath math="12" /> の約数の整除関係と同じ形である。</>}>
                <Fig5_2_1 />
            </Figure>

            <p className="leading-relaxed">代数閉包の中間体には、無限次のものもあります。それらは、現れる次数の集合で分類できます。素因数の指数に無限大を許した「数」を考えると、簡潔に表せます。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (超自然数)">
                <p>素数 <InlineMath math="\ell" /> ごとに <InlineMath math="k_\ell \in \lbrace 0, 1, 2, \ldots, \infty \rbrace" /> を指定した形式的な積 <InlineMath math="\displaystyle \mathfrak{n} = \prod_\ell \ell^{k_\ell}" /> を<b>超自然数（supernatural number）</b>、またはシュタイニッツ数という。正の整数 <InlineMath math="m" /> の各素因数の指数が <InlineMath math="k_\ell" /> 以下のとき、<InlineMath math="m \mid \mathfrak{n}" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-2 (超自然数の例)">
                <p>正の整数は超自然数である。<InlineMath math="2^\infty" /> の約数は <InlineMath math="2" /> の冪の全体、<InlineMath math="\displaystyle \prod_\ell \ell^\infty" /> の約数はすべての正の整数である。</p>
            </ContentBox>

            <p className="leading-relaxed">超自然数は、整数の約数の考えを無限に広げたものです。この言葉で、中間体がすべて書き下せます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-2 (中間体の分類)">
                <p>超自然数 <InlineMath math="\mathfrak{n}" /> に <InlineMath math="\displaystyle \mathbb{F}_{q^{\mathfrak{n}}} = \bigcup_{m \mid \mathfrak{n}} \mathbb{F}_{q^m}" /> を対応させる写像は、超自然数の全体から <InlineMath math="\overline{\mathbb{F}_q} / \mathbb{F}_q" /> の中間体の全体への全単射である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathbb{F}_{q^m}" /> と <InlineMath math="\mathbb{F}_{q^k}" /> の合成体は <InlineMath math="\mathbb{F}_{q^l}" />（<InlineMath math="l" /> は最小公倍数）なので、右辺は体である。中間体 <InlineMath math="E" /> に対して <InlineMath math="D = \lbrace m \mid \mathbb{F}_{q^m} \subset E \rbrace" /> は、約数と最小公倍数について閉じている。<InlineMath math="k_\ell" /> を <InlineMath math="\ell^k \in D" /> となる <InlineMath math="k" /> の上限とすると、<InlineMath math="D" /> は <InlineMath math="\mathfrak{n}" /> の約数の全体になる。<InlineMath math="E" /> は元が生成する有限体の合併なので <InlineMath math="E = \mathbb{F}_{q^{\mathfrak{n}}}" /> である。逆に <InlineMath math="\mathbb{F}_{q^m} \subset \mathbb{F}_{q^{\mathfrak{n}}}" /> なら、有限体は有限個の体の合成に含まれるので <InlineMath math="m \mid \mathfrak{n}" /> である。よって対応は単射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">絶対ガロア群</h2>

            <p className="leading-relaxed">次にガロア群を求めます。フロベニウス写像 <InlineMath math="\varphi(x) = x^q" /> は <InlineMath math="\overline{\mathbb{F}_q}" /> の自己同型で、各有限次部分体ではガロア群を生成します。これを貼り合わせます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-3 (絶対ガロア群)">
                <p>次の位相群の同型があり、フロベニウス <InlineMath math="\varphi" /> は <InlineMath math="1" /> に対応する。</p>
                <BlockMath math="\mathrm{Gal}(\overline{\mathbb{F}_q} / \mathbb{F}_q) \cong \hat{\mathbb{Z}}" />
                <p className="mt-2">特に、<InlineMath math="\varphi" /> の生成する部分群は稠密である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.3-2 により左辺は <InlineMath math="\displaystyle \varprojlim \mathrm{Gal}(\mathbb{F}_{q^n}/\mathbb{F}_q)" /> である。各群は <InlineMath math="\varphi" /> で生成される位数 <InlineMath math="n" /> の巡回群で（3-10 体論I の Theorem 4.3-2）、<InlineMath math="\varphi \mapsto 1" /> により <InlineMath math="\mathbb{Z}/n" /> と同型である。<InlineMath math="m \mid n" /> の制限写像は自然な射影に対応するので、逆極限は <InlineMath math="\hat{\mathbb{Z}}" /> である。<InlineMath math="\mathbb{Z}" /> の像は各 <InlineMath math="\mathbb{Z}/n" /> に全射なので稠密である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">絶対ガロア群は、整数の剰余類を貼り合わせた群になりました。この記述から、有限位数の元が単位元しかないことがわかります。</p>

            <ContentBox type="example" title="Example 5.2-3 (ねじれ元がないこと)">
                <p><InlineMath math="a \in \hat{\mathbb{Z}}" /> が <InlineMath math="k a = 0" />（<InlineMath math="k \geq 1" />）を満たすとする。任意の <InlineMath math="m" /> について <InlineMath math="k a_{km} \equiv 0 \pmod{km}" /> なので <InlineMath math="a_m \equiv a_{km} \equiv 0 \pmod m" />、すなわち <InlineMath math="a = 0" /> である。したがって、<InlineMath math="[\overline{\mathbb{F}_q} : E]" /> が有限となる真の部分体 <InlineMath math="E" /> は存在しない。</p>
            </ContentBox>

            <p className="leading-relaxed">絶対ガロア群が 1 つの元で位相的に生成されるのは、有限体の大きな特徴です。数論でこの事実がどう使われるかに触れます。</p>

            <ContentBox type="remark" title="数論における役割">
                <p>数体では素数ごとに剰余体が有限体になり、そこのフロベニウス写像が持ち上がって数体のガロア群の元を定めます。有限体の絶対ガロア群の単純さが、素数の分解の法則を調べる出発点になっています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、有限体の代数閉包の中間体とガロア群を完全に記述しました。次の節では、有限体上の方程式の解の個数を調べます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\displaystyle \overline{\mathbb{F}_q} = \bigcup_n \mathbb{F}_{q^n}" /> である。</li>
                    <li>中間体は超自然数と 1 対 1 に対応する。</li>
                    <li><InlineMath math="\mathrm{Gal}(\overline{\mathbb{F}_q}/\mathbb{F}_q) \cong \hat{\mathbb{Z}}" /> で、フロベニウスが位相的に生成する。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
