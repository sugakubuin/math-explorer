import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PropertiesOfFiniteFields() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                有限個の元からなる体（有限体）は、これまでに <InlineMath math="\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}" /> や 4 元体 <InlineMath math="\mathbb{F}_4" /> として現れました。この章では有限体を体論の道具で調べ、その構造を完全に決定します。この節ではまず、有限体の元の個数が素数の冪であること、乗法群が巡回群であること、そしてフロベニウス写像が自己同型になることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素体と位数</h2>

            <p className="leading-relaxed">
                どんな体も、<InlineMath math="1" /> から生成される最小の部分体を含みます。
            </p>

            <ContentBox type="definition" title="Definition 4.1-1 (素体)">
                <p>体 <InlineMath math="F" /> のすべての部分体の共通部分は <InlineMath math="F" /> の部分体であり、<InlineMath math="F" /> の最小の部分体である。これを <InlineMath math="F" /> の<b>素体（prime field）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (素体の例)">
                <p>(1) <InlineMath math="\mathbb{Q}" /> の部分体は <InlineMath math="1" /> を含むので、<InlineMath math="1" /> から四則演算で得られる <InlineMath math="\mathbb{Q}" /> 全体を含む。よって <InlineMath math="\mathbb{Q}" /> の素体は <InlineMath math="\mathbb{Q}" /> 自身であり、<InlineMath math="\mathbb{R}" />、<InlineMath math="\mathbb{C}" />、<InlineMath math="\mathbb{Q}(\sqrt{2})" /> の素体も <InlineMath math="\mathbb{Q}" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_p(t)" /> の部分体は <InlineMath math="0, 1, 1 + 1, \ldots" /> を含むので <InlineMath math="\mathbb{F}_p" /> を含み、素体は <InlineMath math="\mathbb{F}_p" /> である。<InlineMath math="\mathbb{F}_4" /> の素体は <InlineMath math="\mathbb{F}_2 = \{0, 1\}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                例で見たように、素体は標数によって <InlineMath math="\mathbb{Q}" /> か <InlineMath math="\mathbb{F}_p" /> のどちらかになります。このことから、有限体の元の個数が決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (素体と有限体の位数)">
                <p>(1) 体 <InlineMath math="F" /> の素体は、標数が 0 なら <InlineMath math="\mathbb{Q}" /> と、標数が素数 <InlineMath math="p" /> なら <InlineMath math="\mathbb{F}_p = \mathbb{Z}/p\mathbb{Z}" /> と同型である。</p>
                <p className="mt-2">(2) 有限体 <InlineMath math="F" /> の標数は素数 <InlineMath math="p" /> であり、<InlineMath math="n = [F : \mathbb{F}_p]" /> とすると <InlineMath math="|F| = p^n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 環準同型 <InlineMath math="\iota : \mathbb{Z} \to F" />、<InlineMath math="k \mapsto k \cdot 1" /> を考える。<InlineMath math="F" /> は整域なので、標数は 0 か素数 <InlineMath math="p" /> である（3-9 環論 Proposition 2.4-2）。標数 <InlineMath math="p" /> なら <InlineMath math="\ker \iota = p\mathbb{Z}" /> で、像は <InlineMath math="\mathbb{Z}/p\mathbb{Z}" /> と同型な体である。標数 0 なら <InlineMath math="\iota" /> は単射で、商体の普遍性（3-9 環論 Theorem 4.3-2）により単射 <InlineMath math="\mathbb{Q} \to F" /> に延長される。どちらの場合も、像は <InlineMath math="1" /> を含むすべての部分体に含まれ、それ自身が部分体なので、素体に等しい。</p>
                <p className="mt-2">(2) 標数 0 なら (1) より <InlineMath math="F" /> は <InlineMath math="\mathbb{Q}" /> と同型な無限部分体を含むので、有限体の標数は素数 <InlineMath math="p" /> である。<InlineMath math="F" /> は素体 <InlineMath math="\mathbb{F}_p" /> 上の有限次元ベクトル空間なので、基底 <InlineMath math="e_1, \ldots, e_n" /> をとると、元は <InlineMath math="\sum c_i e_i" />（<InlineMath math="c_i \in \mathbb{F}_p" />）と一意に書ける。よって <InlineMath math="|F| = p^n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                4 元体の演算表を書き、位数の制約を確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 4.1-2 (<InlineMath math="\mathbb{F}_4" /> の演算と位数 6 の体)</span>}>
                <p>(1) <InlineMath math="\mathbb{F}_4 = \mathbb{F}_2[x]/(x^2 + x + 1) = \{0, 1, \omega, \omega + 1\}" />（<InlineMath math="\omega^2 = \omega + 1" />）では、加法は係数ごとに法 2 で計算し、<InlineMath math="x + x = 0" /> である。乗法は</p>
                <BlockMath math="\omega \cdot \omega = \omega + 1, \quad \omega(\omega + 1) = 1, \quad (\omega + 1)^2 = \omega" />
                <p>で決まる。<InlineMath math="[\mathbb{F}_4 : \mathbb{F}_2] = 2" /> で、<InlineMath math="|\mathbb{F}_4| = 2^2" /> は Proposition 4.1-1 と一致する。</p>
                <p className="mt-2">(2) <InlineMath math="6" /> は素数の冪でないので、6 個の元からなる体は存在しない。同様に 10、12、15 個の元からなる体も存在しない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">乗法群とフロベニウス自己同型</h2>

            <p className="leading-relaxed">
                有限体の <InlineMath math="0" /> でない元は、乗法について有限群をなします。3-9 環論で示した「体の乗法群の有限部分群は巡回群」という定理から、その構造がわかります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-2 (有限体の乗法群)">
                <p><InlineMath math="F" /> を <InlineMath math="q" /> 個の元からなる有限体とする。</p>
                <p className="mt-2">(1) <InlineMath math="F^\times = F \setminus \{0\}" /> は位数 <InlineMath math="q - 1" /> の巡回群である。</p>
                <p className="mt-2">(2) すべての <InlineMath math="a \in F" /> について <InlineMath math="a^q = a" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="F[x]" /> において次が成り立つ。</p>
                <BlockMath math="x^q - x = \prod_{a \in F} (x - a)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は 3-9 環論 Corollary 11.4-2（体の乗法群の有限部分群は巡回群）による。</p>
                <p className="mt-2">(2) <InlineMath math="a \neq 0" /> なら、ラグランジュの定理より <InlineMath math="a" /> の位数は <InlineMath math="q - 1" /> を割り切るので <InlineMath math="a^{q-1} = 1" />、両辺に <InlineMath math="a" /> を掛けて <InlineMath math="a^q = a" /> である。<InlineMath math="a = 0" /> でも成り立つ。</p>
                <p className="mt-2">(3) (2) より <InlineMath math="F" /> の <InlineMath math="q" /> 個の元はすべて <InlineMath math="x^q - x" /> の根である。因数定理を繰り返し使うと、<InlineMath math="\displaystyle \prod_{a \in F}(x - a)" /> は <InlineMath math="x^q - x" /> を割り切る。両辺はともに次数 <InlineMath math="q" /> のモニック多項式なので、等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                乗法群の生成元を具体的に見つけてみます。
            </p>

            <ContentBox type="example" title="Example 4.1-3 (乗法群の生成元)">
                <p>(1) <InlineMath math="\mathbb{F}_7" /> で <InlineMath math="3" /> の冪を計算すると</p>
                <BlockMath math="3, \ 3^2 = 2, \ 3^3 = 6, \ 3^4 = 4, \ 3^5 = 5, \ 3^6 = 1" />
                <p>であり、<InlineMath math="3" /> は位数 6 の巡回群 <InlineMath math="\mathbb{F}_7^\times" /> の生成元である。一方 <InlineMath math="2^3 = 8 = 1" /> なので、<InlineMath math="2" /> は位数 3 で生成元でない。</p>
                <p className="mt-2">(2) <InlineMath math="\mathbb{F}_4^\times = \{1, \omega, \omega^2\}" /> は位数 3 の巡回群で、<InlineMath math="\omega" /> と <InlineMath math="\omega^2 = \omega + 1" /> が生成元である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                §2.3 で、有限体のフロベニウス写像は全単射であることを見ました。これは体の自己同型であり、その位数も決まります。
            </p>

            <ContentBox type="proposition" title="Proposition 4.1-3 (フロベニウス自己同型)">
                <p><InlineMath math="|F| = p^n" /> とする。フロベニウス写像 <InlineMath math="\mathrm{Frob}(a) = a^p" /> は <InlineMath math="F" /> の自己同型であり、自己同型群の元としての位数は <InlineMath math="n" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\mathrm{Frob}" /> は環準同型で、Corollary 2.3-1 の証明より全単射なので、自己同型である。<InlineMath math="\mathrm{Frob}^k(a) = a^{p^k}" /> であり、Proposition 4.1-2 (2) より <InlineMath math="\mathrm{Frob}^n = \mathrm{id}" /> である。<InlineMath math="1 \leq k < n" /> で <InlineMath math="\mathrm{Frob}^k = \mathrm{id}" /> と仮定すると、<InlineMath math="F" /> の <InlineMath math="p^n" /> 個の元がすべて <InlineMath math="x^{p^k} - x" /> の根になるが、この多項式の根は高々 <InlineMath math="p^k < p^n" /> 個なので矛盾する。よって位数は <InlineMath math="n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                8 元体でフロベニウス写像の軌道を追ってみます。
            </p>

            <ContentBox type="example" title={<span>Example 4.1-4 (<InlineMath math="\mathbb{F}_8" /> のフロベニウス自己同型)</span>}>
                <p><InlineMath math="x^3 + x + 1" /> は <InlineMath math="\mathbb{F}_2" /> に根をもたない（<InlineMath math="0 \mapsto 1" />、<InlineMath math="1 \mapsto 1" />）3 次式なので既約であり、<InlineMath math="\mathbb{F}_8 = \mathbb{F}_2(\alpha)" />（<InlineMath math="\alpha^3 = \alpha + 1" />）は 8 元体である。<InlineMath math="\alpha" /> の像を追うと</p>
                <BlockMath math="\begin{aligned} \alpha &\mapsto \alpha^2 \mapsto \alpha^4 = \alpha^2 + \alpha \\ &\mapsto \alpha^8 = \alpha \end{aligned}" />
                <p>となる（<InlineMath math="\alpha^4 = \alpha \cdot \alpha^3 = \alpha^2 + \alpha" />、<InlineMath math="\alpha^7 = 1" />）。<InlineMath math="\mathrm{Frob}" /> は位数 3 で、<InlineMath math="\alpha, \alpha^2, \alpha^2 + \alpha" /> を巡回させる。これらは <InlineMath math="x^3 + x + 1" /> の 3 つの根である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                有限体の記号と応用について述べておきます。
            </p>

            <ContentBox type="remark" title="有限体の記号と応用">
                <p>次節で示すように、位数 <InlineMath math="q" /> の有限体は同型を除いてただ 1 つなので、<InlineMath math="\mathbb{F}_q" /> または <InlineMath math="\mathrm{GF}(q)" /> と書きます。GF はガロア体（Galois field）の略で、有限体を最初に体系的に調べたガロアにちなみます。有限体は、QR コードや CD に使われる誤り訂正符号（リード＝ソロモン符号）、楕円曲線暗号などの基礎となっています。これらの応用は 4-11 体論II で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">
                この節の内容をまとめます。
            </p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>体の最小の部分体を素体といい、標数 0 なら <InlineMath math="\mathbb{Q}" />、標数 <InlineMath math="p" /> なら <InlineMath math="\mathbb{F}_p" /> と同型である。</li>
                    <li>有限体の標数は素数 <InlineMath math="p" /> で、元の個数は <InlineMath math="p^n" />（<InlineMath math="n = [F : \mathbb{F}_p]" />）である。</li>
                    <li>位数 <InlineMath math="q" /> の有限体の乗法群は位数 <InlineMath math="q - 1" /> の巡回群で、<InlineMath math="\displaystyle x^q - x = \prod_{a \in F}(x - a)" /> である。</li>
                    <li>フロベニウス写像 <InlineMath math="a \mapsto a^p" /> は <InlineMath math="\mathbb{F}_{p^n}" /> の位数 <InlineMath math="n" /> の自己同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
