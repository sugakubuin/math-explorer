import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InfiniteGaloisExtensions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">ここまでのガロア理論は、有限次拡大を対象にしてきました。しかし、有理数体の代数閉包や有限体の代数閉包のように、重要な拡大の多くは無限次です。</p>

            <p className="leading-relaxed">この章では、ガロア理論を代数拡大全体に広げます。無限次のガロア群は一見扱いにくそうですが、実は有限群の情報を貼り合わせたものにすぎません。この節では、ガロア群の元が有限次の部分拡大での振る舞いで決まることを示します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">無限次ガロア拡大</h2>

            <ContentBox type="definition" title="Definition 4.1-1 (無限次ガロア拡大)">
                <p>代数拡大 <InlineMath math="K/F" /> が正規かつ分離的であるとき、<b>ガロア拡大</b>という。<InlineMath math="F" /> の元を固定する <InlineMath math="K" /> の自己同型の群を<b>ガロア群</b>といい、<InlineMath math="\mathrm{Gal}(K/F)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.1-1 (すべての素数の平方根)">
                <p><InlineMath math="p_1, p_2, \ldots" /> を素数の列とし、<InlineMath math="K = \mathbb{Q}(\sqrt{p_1}, \sqrt{p_2}, \ldots)" /> とする。各元は有限個の平方根で表せるので <InlineMath math="K/\mathbb{Q}" /> は代数的で、各 <InlineMath math="x^2 - p_i" /> の根をすべて含むので正規である。拡大次数は無限である。</p>
            </ContentBox>

            <p className="leading-relaxed">ガロア拡大の定義は、代数的で正規かつ分離的という形なので、無限次でもそのまま使えます。どの元も有限次ガロア拡大に含まれるので、全体は有限次ガロア拡大の合併です。</p>

            <ContentBox type="proposition" title="Proposition 4.1-1 (有限次部分拡大の合併)">
                <p><InlineMath math="K/F" /> をガロア拡大とする。<InlineMath math="K" /> の任意の有限個の元は、ある有限次ガロア拡大 <InlineMath math="E/F" />（<InlineMath math="E \subset K" />）に含まれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>元 <InlineMath math="\alpha_1, \ldots, \alpha_n" /> の最小多項式の積の根は、正規性によりすべて <InlineMath math="K" /> に入る。それらを添加した体 <InlineMath math="E" /> は分解体なので有限次正規で、<InlineMath math="K/F" /> が分離的なので分離的である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">全体のガロア群の元は、有限次の部分拡大に制限できます。逆に、部分拡大の自己同型はすべて全体に延長できます。これにより、有限次の情報と全体の情報が結び付きます。</p>

            <ContentBox type="theorem" title="Theorem 4.1-1 (制限写像の全射性と固定体)">
                <p><InlineMath math="K/F" /> をガロア拡大、<InlineMath math="E" /> を <InlineMath math="F" /> 上正規な中間体とする。</p>
                <p className="mt-2">(1) 制限写像 <InlineMath math="\mathrm{Gal}(K/F) \to \mathrm{Gal}(E/F)" /> は全射準同型で、核は <InlineMath math="\mathrm{Gal}(K/E)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="K^{\mathrm{Gal}(K/F)} = F" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K" /> を含む <InlineMath math="F" /> の代数閉包を <InlineMath math="\Omega" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="\tau \in \mathrm{Gal}(E/F)" /> をとる。<InlineMath math="\Omega" /> は包含写像と <InlineMath math="\tau" /> の 2 通りで <InlineMath math="E" /> の代数閉包になるので、代数閉包の一意性（3-10 体論I の Theorem 3.3-1）により、<InlineMath math="\tau" /> を延長する <InlineMath math="\Omega" /> の自己同型 <InlineMath math="\tilde{\tau}" /> がある。<InlineMath math="K/F" /> は正規なので <InlineMath math="\tilde{\tau}(K) = K" /> で、<InlineMath math="\tilde{\tau}" /> の <InlineMath math="K" /> への制限が求める元である。核の記述は定義から明らかである。</p>
                <p className="mt-2">(2) <InlineMath math="\alpha \in K \setminus F" /> とする。Proposition 4.1-1 により <InlineMath math="\alpha" /> を含む有限次ガロア拡大 <InlineMath math="E/F" /> があり、有限次の基本定理から <InlineMath math="\tau(\alpha) \neq \alpha" /> となる <InlineMath math="\tau \in \mathrm{Gal}(E/F)" /> がある。(1) により <InlineMath math="\tau" /> を <InlineMath math="K" /> に延長すれば、<InlineMath math="\alpha" /> は固定されない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">今度は逆に、有限次の部分拡大ごとに自己同型を選んで、全体の自己同型を作ります。必要なのは、大きい体で選んだものを小さい体に制限すると一致する、という整合性だけです。</p>

            <ContentBox type="theorem" title="Theorem 4.1-2 (整合的な族による記述)">
                <p><InlineMath math="K/F" /> をガロア拡大とする。有限次ガロア部分拡大 <InlineMath math="E" /> ごとに <InlineMath math="\sigma_E \in \mathrm{Gal}(E/F)" /> が与えられ、<InlineMath math="E \subset E'" /> なら <InlineMath math="\sigma_{E'}|_E = \sigma_E" /> であるとする。このとき、すべての <InlineMath math="E" /> で <InlineMath math="\sigma|_E = \sigma_E" /> となる <InlineMath math="\sigma \in \mathrm{Gal}(K/F)" /> がただ 1 つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha \in K" /> に対して、<InlineMath math="\alpha \in E" /> となる <InlineMath math="E" /> をとり <InlineMath math="\sigma(\alpha) = \sigma_E(\alpha)" /> とする。2 つの <InlineMath math="E_1, E_2" /> に対しては、それらを含む有限次ガロア拡大 <InlineMath math="E_3" /> があるので整合性から値は一致する。任意の 2 元は 1 つの <InlineMath math="E" /> に入るので <InlineMath math="\sigma" /> は体の準同型である。逆向きの族 <InlineMath math="\sigma_E^{-1}" /> から逆写像が作れる。一意性は明らかである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この定理により、ガロア群の元は、無限個の有限の選択を整合的に行うことで構成できます。平方根をすべて添加した体では、各平方根の符号を自由に選べます。</p>

            <ContentBox type="example" title="Example 4.1-2 (平方根の符号の群)">
                <p>Example 4.1-1 の <InlineMath math="K" /> では、<InlineMath math="\sigma \in \mathrm{Gal}(K/\mathbb{Q})" /> は符号 <InlineMath math="\varepsilon_i" />（<InlineMath math="\sigma(\sqrt{p_i}) = \varepsilon_i \sqrt{p_i}" />）で決まる。有限個の符号の選び方はすべて実現する（Theorem 3.5-1 の位数の等式）ので、Theorem 4.1-2 により次の同型を得る。</p>
                <BlockMath math="\mathrm{Gal}(K/\mathbb{Q}) \cong \prod_{i=1}^{\infty} \mathbb{Z}/2" />
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">素朴な基本定理の破綻</h2>

            <p className="leading-relaxed">有限次の基本定理では、部分群と中間体が 1 対 1 に対応しました。無限次ではこのままでは成り立ちません。異なる部分群が、同じ固定体をもつことがあるからです。</p>

            <ContentBox type="example" title="Example 4.1-3 (フロベニウスが生成する部分群)">
                <p><InlineMath math="\displaystyle K = \bigcup_{n} \mathbb{F}_{p^{3^n}}" /> とし、<InlineMath math="\varphi(x) = x^p" /> とする。<InlineMath math="H = \lbrace \varphi^m \mid m \in \mathbb{Z} \rbrace" /> の固定体は <InlineMath math="\mathbb{F}_p" /> なので、全体 <InlineMath math="\mathrm{Gal}(K/\mathbb{F}_p)" /> と固定体が同じである。</p>
                <p className="mt-2"><InlineMath math="a_n = (3^n - 1)/2" /> とすると <InlineMath math="a_{n+1} \equiv a_n \pmod{3^n}" /> なので、<InlineMath math="\sigma|_{\mathbb{F}_{p^{3^n}}} = \varphi^{a_n}" /> となる <InlineMath math="\sigma" /> がある（Theorem 4.1-2）。<InlineMath math="\sigma = \varphi^m" /> なら、すべての <InlineMath math="n" /> で <InlineMath math="2 m \equiv -1 \pmod{3^n}" /> となり <InlineMath math="2m = -1" /> で矛盾する。よって <InlineMath math="H \neq \mathrm{Gal}(K/\mathbb{F}_p)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">反例で何が起きたのかを振り返ります。<InlineMath math="\sigma" /> は <InlineMath math="H" /> に属さないのに、どの有限次部分体の上でも <InlineMath math="H" /> の元と一致していました。つまり <InlineMath math="\sigma" /> は <InlineMath math="H" /> の元で「近似」されています。</p>

            <ContentBox type="remark" title="極限としての自己同型">
                <p>上の <InlineMath math="\sigma" /> は、どの有限次部分体の上でも <InlineMath math="H" /> の元と一致します。つまり <InlineMath math="\sigma" /> は <InlineMath math="H" /> の元の極限のようなものです。固定体は極限まで含めた部分群しか区別できないので、ガロア群に位相を入れる必要があります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、無限次ガロア拡大の自己同型群を有限次の情報で記述し、基本定理がそのままは成り立たないことを見ました。次の節では、近似の考えを位相として定式化します。</p>

            <ContentBox type="note" title="§4.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ガロア拡大は有限次ガロア拡大の合併で、制限写像は全射である。</li>
                    <li>ガロア群の元は、有限次部分拡大の整合的な族と同じである。</li>
                    <li>無限次では、固定体が同じでも異なる部分群がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
