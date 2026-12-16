import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function InfinitudeOfPrimes() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                素数は <InlineMath math="2, 3, 5, 7, 11, \ldots" /> と続きますが、どこまでも続くのでしょうか。本節では、素数が無限に存在することのユークリッドによる証明を学び、同じ考え方で特定の形の素数が無限にあることも示します。最後に、この方向の到達点であるディリクレの算術級数定理を紹介します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ユークリッドの証明</h2>

            <p>
                素数が有限個しかないとすると、それらをすべて掛け合わせた数を考えることができます。この数に <InlineMath math="1" /> を足すと、どの素数でも割り切れない数ができてしまいます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (素数の無限性)">
                <p>素数は無限に存在する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>素数が有限個しかないと仮定し、それらを <InlineMath math="p_1, p_2, \ldots, p_k" /> とする。</p>
                <BlockMath math="N = p_1 p_2 \cdots p_k + 1" />
                <p className="mt-2">とおくと <InlineMath math="N \geq 3" /> なので、Proposition 3.1-1 より <InlineMath math="N" /> は素因数 <InlineMath math="q" /> をもつ。仮定より <InlineMath math="q" /> はある <InlineMath math="p_i" /> に等しい。すると <InlineMath math="p_i \mid N" /> かつ <InlineMath math="p_i \mid p_1 \cdots p_k" /> なので、Proposition 1.1-2 より <InlineMath math="p_i \mid (N - p_1 \cdots p_k) = 1" /> となる。これは <InlineMath math="p_i \geq 2" /> に反する。よって素数は無限に存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明に現れた <InlineMath math="N" /> について、よくある誤解があります。<InlineMath math="N" /> 自身が素数になるとは限りません。
            </p>

            <ContentBox type="example" title="Example 3.4-1 (ユークリッドの数)">
                <p>(1) <InlineMath math="2 \times 3 \times 5 \times 7 + 1 = 211" /> は、<InlineMath math="\sqrt{211} < 15" /> 以下の素数 <InlineMath math="2, 3, 5, 7, 11, 13" /> で割り切れないので素数である。</p>
                <p className="mt-2">(2) <InlineMath math="2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30031 = 59 \times 509" /> は合成数である。しかし素因数 <InlineMath math="59" /> と <InlineMath math="509" /> は、確かに <InlineMath math="2, 3, 5, 7, 11, 13" /> のどれとも異なる。証明が保証するのは「<InlineMath math="N" /> が新しい素因数をもつ」ことであり、「<InlineMath math="N" /> が素数である」ことではない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">特定の形の素数</h2>

            <p>
                <InlineMath math="3" /> 以外の奇数の素数は、<InlineMath math="4" /> で割って <InlineMath math="1" /> 余るもの（<InlineMath math="5, 13, 17, \ldots" />）と <InlineMath math="3" /> 余るもの（<InlineMath math="3, 7, 11, 19, \ldots" />）に分かれます。ユークリッドの議論を少し工夫すると、後者が無限にあることを示せます。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 3.4-1 (<InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素数)</span>}>
                <p><InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素数は無限に存在する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="4" /> で割って <InlineMath math="1" /> 余る整数どうしの積は、<InlineMath math="4" /> で割って <InlineMath math="1" /> 余ることを確かめる。実際</p>
                <BlockMath math="(4a + 1)(4b + 1) = 4(4ab + a + b) + 1" />
                <p className="mt-2">である。帰納法により、<InlineMath math="4" /> で割って <InlineMath math="1" /> 余る整数をいくつ掛けても <InlineMath math="4" /> で割って <InlineMath math="1" /> 余る。</p>
                <p className="mt-2"><InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素数が有限個しかないと仮定し、それらを <InlineMath math="p_1, \ldots, p_k" /> とする（<InlineMath math="p_1 = 3" /> を含む）。</p>
                <BlockMath math="N = 4p_1 p_2 \cdots p_k - 1 = 4(p_1 \cdots p_k - 1) + 3" />
                <p className="mt-2">とおくと、<InlineMath math="N" /> は <InlineMath math="4" /> で割って <InlineMath math="3" /> 余る奇数である。<InlineMath math="N" /> の素因数はすべて奇数なので、<InlineMath math="4" /> で割って <InlineMath math="1" /> か <InlineMath math="3" /> 余る。もしすべてが <InlineMath math="1" /> 余るなら、上で示したことから <InlineMath math="N" /> も <InlineMath math="1" /> 余ることになり矛盾する。よって <InlineMath math="N" /> は <InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素因数 <InlineMath math="q" /> をもち、仮定より <InlineMath math="q = p_i" /> となる <InlineMath math="i" /> がある。すると <InlineMath math="p_i \mid N" /> かつ <InlineMath math="p_i \mid 4p_1 \cdots p_k" /> なので <InlineMath math="p_i \mid 1" /> となり、矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                証明で作った <InlineMath math="N" /> を、実際に計算してみます。
            </p>

            <ContentBox type="example" title="Example 3.4-2 (新しい素数の生成)">
                <p><InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素数を小さい順に並べると <InlineMath math="3, 7, 11, 19, 23, 31, 43, \ldots" /> である。<InlineMath math="p_1 = 3" />、<InlineMath math="p_2 = 7" /> だけが既知だとすると、<InlineMath math="N = 4 \times 3 \times 7 - 1 = 83" /> である。<InlineMath math="83" /> は <InlineMath math="\sqrt{83} < 10" /> 以下の素数 <InlineMath math="2, 3, 5, 7" /> で割り切れないので素数であり、<InlineMath math="83 = 4 \times 20 + 3" /> は確かに <InlineMath math="4" /> で割って <InlineMath math="3" /> 余る新しい素数である。</p>

            </ContentBox>

            <p>
                同じ方法を <InlineMath math="4" /> で割って <InlineMath math="1" /> 余る素数に使おうとすると、うまくいきません。<InlineMath math="4" /> で割って <InlineMath math="3" /> 余る数どうしの積（例えば <InlineMath math="3 \times 7 = 21" />）は <InlineMath math="1" /> 余るので、<InlineMath math="N" /> の素因数の種類を制限できないからです。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ディリクレの算術級数定理</h2>

            <p>
                一般に、初項 <InlineMath math="a" />、公差 <InlineMath math="d" /> の等差数列に素数が無限に含まれるかを問うことができます。<InlineMath math="a" /> と <InlineMath math="d" /> が共通の因数をもてば数列のすべての項がその因数で割り切れるので、<InlineMath math="\gcd(a, d) = 1" /> が必要です。ディリクレは、この条件が十分でもあることを証明しました。
            </p>

            <ContentBox type="theorem" title="Theorem 3.4-2 (ディリクレの算術級数定理)">
                <p>正の整数 <InlineMath math="a, d" /> が <InlineMath math="\gcd(a, d) = 1" /> をみたすならば、等差数列</p>
                <BlockMath math="a, \ a + d, \ a + 2d, \ a + 3d, \ \ldots" />
                <p className="mt-2">は無限個の素数を含む。この定理を<b>ディリクレの算術級数定理（Dirichlet's theorem on arithmetic progressions）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>この定理の完全な証明には、複素関数論と指標の理論を用いた解析的な手法が必要であり、本講義の範囲を大きく超える。ここでは証明の骨格だけを述べる。</p>
                <p className="mt-2">ディリクレは、オイラーによる「素数の逆数の和 <InlineMath math="\sum 1/p" /> は発散する」という結果を精密化した。<InlineMath math="d" /> を法とする指標（ディリクレ指標）<InlineMath math="\chi" /> ごとに <InlineMath math="L" /> 関数 <InlineMath math="\displaystyle L(s, \chi) = \sum_{n=1}^{\infty} \chi(n) n^{-s}" /> を導入し、指標の直交性を使って、<InlineMath math="a + nd" /> の形の素数 <InlineMath math="p" /> についての和 <InlineMath math="\sum 1/p" /> を <InlineMath math="\log L(s, \chi)" /> の和として取り出す。核心は、自明でないすべての指標について <InlineMath math="L(1, \chi) \neq 0" /> を示すことであり、これによって <InlineMath math="s \to 1" /> のとき <InlineMath math="a + nd" /> の形の素数の逆数の和が発散することがわかる。和が発散するので、そのような素数は無限に存在する。詳細は解析的数論で扱う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                この定理は Proposition 3.4-1 を含む大きな一般化です。具体的な数列で様子を確かめます。
            </p>

            <ContentBox type="example" title="Example 3.4-3 (等差数列の中の素数)">
                <p>(1) <InlineMath math="a = 1" />、<InlineMath math="d = 4" /> の数列 <InlineMath math="1, 5, 9, 13, 17, 21, 25, 29, 33, 37, 41, \ldots" /> には素数 <InlineMath math="5, 13, 17, 29, 37, 41" /> が含まれる。Theorem 3.4-2 より、<InlineMath math="4" /> で割って <InlineMath math="1" /> 余る素数も無限に存在する。</p>
                <p className="mt-2">(2) <InlineMath math="a = 4" />、<InlineMath math="d = 6" /> では <InlineMath math="\gcd(4, 6) = 2" /> であり、数列 <InlineMath math="4, 10, 16, 22, \ldots" /> はすべて <InlineMath math="2" /> より大きい偶数なので、素数を一つも含まない。仮定 <InlineMath math="\gcd(a, d) = 1" /> は外せない。</p>

            </ContentBox>

            <p>
                ユークリッド型の証明がどこまで通用するのかは、自然な疑問です。
            </p>

            <ContentBox type="remark" title="解析的数論への入口">
                <p>Proposition 3.4-1 のような初等的な証明は、<InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素数のように特別な形の等差数列にしか使えません。一般の <InlineMath math="a, d" /> に対しては、解析学の道具を使ったディリクレの方法が必要になります。1837年に発表されたディリクレの証明は、整数の問題を関数の性質に翻訳して解く解析的数論の出発点となりました。この分野は解析的数論で本格的に学びます。</p>

            </ContentBox>


            <p className="leading-relaxed">
                この節では「素数の無限性」を学びました。大切な点を次に整理します。続く §3.5 では「エラトステネスの篩（ふるい）と素数分布」に進みます。
            </p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>素数は無限に存在する（Theorem 3.4-1）。証明は <InlineMath math="N = p_1 \cdots p_k + 1" /> の素因数が新しい素数になることによる。</li>
                    <li><InlineMath math="4" /> で割って <InlineMath math="3" /> 余る素数も無限に存在する（Proposition 3.4-1）。</li>
                    <li><InlineMath math="\gcd(a, d) = 1" /> なら等差数列 <InlineMath math="a + nd" /> は無限個の素数を含む（ディリクレの算術級数定理、Theorem 3.4-2）。証明には解析的な手法が必要である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
