import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SeparableDegree() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">分離拡大では、代数閉包への埋め込みが、拡大次数と同じ個数だけありました。これがガロア理論で自己同型を数えるときの基礎でした。</p>

            <p className="leading-relaxed">非分離拡大では、根が重なるために埋め込みが足りなくなります。そこでこの節では、埋め込みの個数そのものを次数の一種として扱います。この節の定義は任意の標数で有効です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分離次数と非分離次数</h2>

            <p className="leading-relaxed">以下、<InlineMath math="\Omega" /> は <InlineMath math="F" /> の代数閉包とします。<InlineMath math="F" /> の元を固定する体の準同型 <InlineMath math="K \to \Omega" /> を、<InlineMath math="F" /> 上の埋め込みとよびます。埋め込みの個数と、拡大次数との比に名前を付けます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (分離次数・非分離次数)">
                <p>有限次拡大 <InlineMath math="K/F" /> に対して、<InlineMath math="F" /> 上の埋め込み <InlineMath math="K \to \Omega" /> の個数を<b>分離次数（separable degree）</b>といい、<InlineMath math="[K : F]_s" /> と書く。また次の値を<b>非分離次数（inseparable degree）</b>という。</p>
                <BlockMath math="[K : F]_i = \frac{[K : F]}{[K : F]_s}" />
                <p className="mt-2">代数閉包は <InlineMath math="F" /> 上の同型を除いて一意なので（3-10 体論I の Theorem 3.3-1）、<InlineMath math="[K : F]_s" /> は <InlineMath math="\Omega" /> の取り方によらない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (2 つの 2 次拡大)">
                <p>(1) <InlineMath math="\mathbb{Q}(\sqrt{2})/\mathbb{Q}" /> の埋め込みは <InlineMath math="\sqrt{2} \mapsto \pm \sqrt{2}" /> の 2 個なので、分離次数は <InlineMath math="2" />、非分離次数は <InlineMath math="1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="F = \mathbb{F}_2(t)" />、<InlineMath math="K = F(u)" />、<InlineMath math="u^2 = t" /> とする。<InlineMath math="x^2 - t = (x - u)^2" /> の根は <InlineMath math="u" /> だけなので、埋め込みは 1 個である。分離次数は <InlineMath math="1" />、非分離次数は <InlineMath math="2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">単拡大 <InlineMath math="F(\alpha)" /> の埋め込みは <InlineMath math="\alpha" /> の行き先で決まるので、個数は最小多項式の相異なる根の個数です。根が何個あるかを知るには、重根がどのように現れるかを知る必要があります。非分離な既約多項式は、次の形をしています。</p>

            <ContentBox type="lemma" title="Lemma 2.2-1 (非分離な既約多項式の標準形)">
                <p><InlineMath math="F" /> の標数を <InlineMath math="p > 0" />、<InlineMath math="f \in F[x]" /> をモニック既約多項式とする。分離的な既約多項式 <InlineMath math="g \in F[x]" /> と <InlineMath math="e \geq 0" /> で <InlineMath math="f(x) = g(x^{p^e})" /> となるものがある。このとき、<InlineMath math="f" /> の各根は重複度 <InlineMath math="p^e" /> をもち、<InlineMath math="\Omega" /> における相異なる根の個数は <InlineMath math="\deg g" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="f' = 0" /> なら <InlineMath math="f(x) = f_1(x^p)" /> と書ける。これを繰り返すと次数が下がるので、いつかは <InlineMath math="g' \neq 0" /> で <InlineMath math="f(x) = g(x^{p^e})" /> となる。<InlineMath math="g" /> が分解すれば <InlineMath math="f" /> も分解するから、<InlineMath math="g" /> は既約である。<InlineMath math="g' \neq 0" /> なので <InlineMath math="g" /> は分離的である（3-10 体論I の Corollary 2.1-1）。</p>
                <p className="mt-2"><InlineMath math="\Omega" /> で <InlineMath math="\displaystyle g = \prod_j (x - \beta_j)" />（<InlineMath math="\beta_j" /> は相異なる）と書き、<InlineMath math="\gamma_j^{p^e} = \beta_j" /> となる <InlineMath math="\gamma_j" /> をとる。次が成り立つ。</p>
                <BlockMath math="f(x) = \prod_j (x^{p^e} - \beta_j) = \prod_j (x - \gamma_j)^{p^e}" />
                <p className="mt-2"><InlineMath math="\beta_j" /> が相異なるので <InlineMath math="\gamma_j" /> も相異なる。これで主張が示された。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">既約多項式は、分離多項式に <InlineMath math="x^{p^e}" /> を代入した形に書けます。分離多項式の次数が分離次数、<InlineMath math="p^e" /> が非分離次数です。具体例で読み取ります。</p>

            <ContentBox type="example" title={<span>Example 2.2-2 (<InlineMath math="x" /> の 6 次の非分離多項式)</span>}>
                <p><InlineMath math="F = \mathbb{F}_3(t)" />、<InlineMath math="f(x) = x^6 - t" /> とする。<InlineMath math="f" /> は <InlineMath math="t" /> に関するアイゼンシュタインの判定法により既約である。<InlineMath math="g(y) = y^2 - t" /> について <InlineMath math="f(x) = g(x^3)" /> で、<InlineMath math="e = 1" /> である。根 <InlineMath math="\alpha" /> に対して <InlineMath math="[F(\alpha) : F]_s = 2" />、<InlineMath math="[F(\alpha) : F]_i = 3" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">次数の積公式</h2>

            <p className="leading-relaxed">拡大次数と同じように、分離次数も塔に沿って掛け算になります。鍵は、下の段の埋め込みの 1 つを上の段へ延長する方法の個数が、もとの埋め込みの選び方によらないことです。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (分離次数の積公式)">
                <p>有限次拡大の塔 <InlineMath math="F \subset E \subset K" /> について、次が成り立つ。</p>
                <BlockMath math="[K : F]_s = [K : E]_s \cdot [E : F]_s" />
                <BlockMath math="[K : F]_i = [K : E]_i \cdot [E : F]_i" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、任意の埋め込み <InlineMath math="\sigma : E \to \Omega" /> の <InlineMath math="K" /> への延長の個数が <InlineMath math="[K : E]_s" /> であることを示す。<InlineMath math="K = E(\alpha_1, \ldots, \alpha_n)" /> とし、<InlineMath math="E_k = E(\alpha_1, \ldots, \alpha_k)" /> とおく。<InlineMath math="E_{k-1}" /> の埋め込み <InlineMath math="\tau" /> の <InlineMath math="E_k" /> への延長は、<InlineMath math="\alpha_k" /> の最小多項式 <InlineMath math="f_k" /> に <InlineMath math="\tau" /> を施した <InlineMath math="\tau f_k" /> の根と 1 対 1 に対応する（3-10 体論I の Lemma 3.1-1）。<InlineMath math="\tau" /> は体の準同型なので、<InlineMath math="f_k = g(x^{p^e})" /> という形と <InlineMath math="g" /> の分離性を保つ。よって根の個数は <InlineMath math="\tau" /> によらない（標数 <InlineMath math="0" /> では <InlineMath math="\tau f_k" /> の根はすべて単根である）。</p>
                <p className="mt-2">したがって延長の総数は、各段の根の個数の積で、<InlineMath math="\sigma" /> によらない。<InlineMath math="\sigma" /> が包含写像の場合を見れば、この数は <InlineMath math="[K : E]_s" /> である。</p>
                <p className="mt-2"><InlineMath math="F" /> 上の埋め込み <InlineMath math="K \to \Omega" /> は、<InlineMath math="E" /> への制限で分類できる。制限は <InlineMath math="[E : F]_s" /> 通りあり、それぞれの延長が <InlineMath math="[K : E]_s" /> 個なので第 1 式が得られる。第 2 式は連鎖律と第 1 式から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積公式により、分離次数の性質は単拡大の場合に帰着できます。特に、分離次数は拡大次数を割り切り、その商は <InlineMath math="p" /> の冪になります。</p>

            <ContentBox type="corollary" title="Corollary 2.2-1 (次数の割り切れ方)">
                <p>有限次拡大 <InlineMath math="K/F" /> の非分離次数 <InlineMath math="[K : F]_i" /> は、標数 <InlineMath math="p > 0" /> のとき <InlineMath math="p" /> の冪であり、標数 <InlineMath math="0" /> のとき <InlineMath math="1" /> である。特に <InlineMath math="[K : F]_s" /> は <InlineMath math="[K : F]" /> を割る。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> を単拡大の列に分けると、Theorem 2.2-1 により <InlineMath math="[K : F]_i" /> は各段の非分離次数の積である。単拡大では、Lemma 2.2-1 により非分離次数は <InlineMath math="p^e" /> である。標数 <InlineMath math="0" /> では既約多項式が分離的なので <InlineMath math="1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分離次数が拡大次数に等しいということは、根の重なりがどこにもないということです。次の定理は、これが分離性の定義と一致することを述べます。</p>

            <ContentBox type="theorem" title="Theorem 2.2-2 (分離拡大の判定)">
                <p>有限次拡大 <InlineMath math="K/F" /> について、次の 2 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="K/F" /> は分離拡大である。</p>
                <p className="mt-2">(2) <InlineMath math="[K : F]_s = [K : F]" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) から (2)：<InlineMath math="K = F(\alpha_1, \ldots, \alpha_n)" /> とし、<InlineMath math="F_k = F(\alpha_1, \ldots, \alpha_k)" /> とおく。<InlineMath math="\alpha_k" /> の <InlineMath math="F_{k-1}" /> 上の最小多項式は <InlineMath math="F" /> 上の最小多項式を割るので、分離的である。よって各段で分離次数と拡大次数は一致し、Theorem 2.2-1 から結論を得る。</p>
                <p className="mt-2">(2) から (1)：<InlineMath math="\alpha \in K" /> をとる。どの拡大でも分離次数は拡大次数以下で、Theorem 2.2-1 により <InlineMath math="[K : F]_s" /> は <InlineMath math="[K : F(\alpha)]_s" /> と <InlineMath math="[F(\alpha) : F]_s" /> の積である。<InlineMath math="[K : F]_s = [K : F]" /> なら両方の因子で等号が成り立つ。よって <InlineMath math="\alpha" /> の最小多項式の根はすべて相異なる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この判定法を使うと、分離性を次数の計算に置き換えられます。分離性の推移性は、次数の積公式からただちに従います。</p>

            <ContentBox type="corollary" title="Corollary 2.2-2 (分離性の推移性)">
                <p>(1) 代数拡大の塔 <InlineMath math="F \subset E \subset K" /> で <InlineMath math="K/E" /> と <InlineMath math="E/F" /> が分離的なら、<InlineMath math="K/F" /> は分離的である。</p>
                <p className="mt-2">(2) <InlineMath math="F" /> 上分離的な元で生成される代数拡大は、<InlineMath math="F" /> 上分離的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="\alpha \in K" /> の <InlineMath math="E" /> 上の最小多項式の係数を添加した体を <InlineMath math="E_0" /> とする。<InlineMath math="E_0/F" /> と <InlineMath math="E_0(\alpha)/E_0" /> は有限次分離拡大なので、Theorem 2.2-2 と Theorem 2.2-1 により <InlineMath math="E_0(\alpha)/F" /> は分離的である。</p>
                <p className="mt-2">(2) どの元も有限個の生成元で表せる。生成元を 1 つずつ添加すると各段は分離的なので、(1) から結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">推移性の応用として、分離的な元の和や積は再び分離的になります。したがって分離的な元の全体は体をつくります。この体は次の節で重要な役割を果たします。</p>

            <ContentBox type="example" title="Example 2.2-3 (分離的な元の演算)">
                <p><InlineMath math="F = \mathbb{F}_p(t)" /> 上で、<InlineMath math="\alpha" /> を <InlineMath math="x^p - x - t" /> の根、<InlineMath math="\beta = \sqrt{t}" />（<InlineMath math="p" /> は奇素数）とする。<InlineMath math="\alpha, \beta" /> はどちらも分離的なので、<InlineMath math="F(\alpha, \beta)/F" /> は分離拡大で、<InlineMath math="\alpha + \beta" /> や <InlineMath math="\alpha \beta" /> も分離的である。</p>
            </ContentBox>

            <p className="leading-relaxed">分離次数は、ガロア理論で自己同型の個数を数えるときの土台になります。次数と埋め込みの個数の関係を整理しておきます。</p>

            <ContentBox type="remark" title="埋め込みを数える視点">
                <p><InlineMath math="F" /> の元を固定する <InlineMath math="K" /> の自己同型は、<InlineMath math="F" /> 上の埋め込みの一種です。そのため自己同型の個数は <InlineMath math="[K : F]_s" /> 以下で、等号は <InlineMath math="K/F" /> が正規拡大のときに成り立ちます。ガロア拡大は、<InlineMath math="[K : F]_s = [K : F]" /> と正規性の両方を満たす拡大です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、分離次数と非分離次数を定義し、積公式と分離性の判定法を得ました。次の節では、分離次数が <InlineMath math="1" /> になる、正反対の拡大を調べます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分離次数は <InlineMath math="F" /> 上の埋め込み <InlineMath math="K \to \Omega" /> の個数である。</li>
                    <li>分離次数と非分離次数は塔に関して積になる。非分離次数は標数の冪である。</li>
                    <li>分離拡大であることは <InlineMath math="[K : F]_s = [K : F]" /> と同値で、分離性は推移的である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
