import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PellEquationFormulation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                Chapter 2 では1次の不定方程式 <InlineMath math="ax + by = c" /> の解全体を求めました。Chapter 9 では、2次の不定方程式の代表例であるペル方程式 <InlineMath math="x^2 - dy^2 = 1" /> を扱います。本節では方程式を定式化し、<InlineMath math="x + y\sqrt{d}" /> という数の掛け算を使うと、一つの解から新しい解が次々に作れることを示します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ペル方程式と自明な解</h2>

            <p>
                <InlineMath math="x^2 - 2y^2 = 1" /> をみたす整数の組を探すと、<InlineMath math="(x, y) = (\pm 1, 0)" /> はすぐに見つかります。それ以外にも、<InlineMath math="(3, 2)" /> が <InlineMath math="9 - 8 = 1" /> をみたします。このように、<InlineMath math="d" /> を定めて <InlineMath math="x^2 - dy^2 = 1" /> の整数解を探す問題を考えます。
            </p>

            <ContentBox type="definition" title="Definition 9.1-1 (ペル方程式)">
                <p>平方数でない正の整数 <InlineMath math="d" /> について、方程式</p>
                <BlockMath math="x^2 - dy^2 = 1" />
                <p className="mt-2">の整数解 <InlineMath math="(x, y)" /> を求める問題を<b>ペル方程式（Pell's equation）</b>という。<InlineMath math="(x, y) = (\pm 1, 0)" /> を<b>自明な解</b>といい、<InlineMath math="x > 0" /> かつ <InlineMath math="y > 0" /> である解を<b>正の解</b>という。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 9.1-1 (ペル方程式の解)">
                <p>(1) <InlineMath math="d = 2" /> のとき、<InlineMath math="(3, 2)" /> は <InlineMath math="3^2 - 2 \cdot 2^2 = 9 - 8 = 1" />、<InlineMath math="(17, 12)" /> は <InlineMath math="17^2 - 2 \cdot 12^2 = 289 - 288 = 1" /> をみたすので、どちらも正の解である。</p>
                <p className="mt-2">(2) <InlineMath math="d = 3" /> のとき、<InlineMath math="(2, 1)" /> は <InlineMath math="2^2 - 3 \cdot 1^2 = 1" /> をみたす正の解である。</p>

            </ContentBox>

            <p>
                定義で <InlineMath math="d" /> を平方数でないとしたのは、<InlineMath math="d" /> が平方数だと問題がつまらなくなるからです。
            </p>

            <ContentBox type="proposition" title={<span>Proposition 9.1-1 (<InlineMath math="d" /> が平方数の場合)</span>}>
                <p><InlineMath math="d = n^2" />（<InlineMath math="n" /> は正の整数）のとき、<InlineMath math="x^2 - dy^2 = 1" /> の整数解は自明な解 <InlineMath math="(\pm 1, 0)" /> だけである。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x^2 - n^2 y^2 = (x - ny)(x + ny) = 1" /> であり、<InlineMath math="x - ny" /> と <InlineMath math="x + ny" /> は整数なので、どちらも <InlineMath math="1" /> であるか、どちらも <InlineMath math="-1" /> である。いずれの場合も <InlineMath math="x - ny = x + ny" /> なので <InlineMath math="2ny = 0" /> であり、<InlineMath math="n \geq 1" /> より <InlineMath math="y = 0" /> である。すると <InlineMath math="x^2 = 1" /> より <InlineMath math="x = \pm 1" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                具体的な <InlineMath math="d" /> で確かめます。
            </p>

            <ContentBox type="example" title={<span>Example 9.1-2 (<InlineMath math="d = 4" /> の場合)</span>}>
                <p><InlineMath math="x^2 - 4y^2 = (x - 2y)(x + 2y) = 1" /> より、<InlineMath math="x - 2y = x + 2y = 1" /> または <InlineMath math="x - 2y = x + 2y = -1" /> である。どちらでも <InlineMath math="4y = 0" /> より <InlineMath math="y = 0" />、<InlineMath math="x = \pm 1" /> となり、自明な解しかない。</p>

            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ノルムと解の積</h2>

            <p>
                Example 9.1-1 の二つの解 <InlineMath math="(3, 2)" /> と <InlineMath math="(17, 12)" /> には関係があります。それを見るために、解 <InlineMath math="(x, y)" /> を数 <InlineMath math="x + y\sqrt{d}" /> と同一視します。
            </p>

            <ContentBox type="definition" title={<span>Definition 9.1-2 (<InlineMath math="\mathbb{Z}[\sqrt{d}]" /> とノルム)</span>}>
                <p>平方数でない正の整数 <InlineMath math="d" /> に対し、集合</p>
                <BlockMath math="\mathbb{Z}[\sqrt{d}] = \{x + y\sqrt{d} \mid x, y \in \mathbb{Z}\}" />
                <p className="mt-2">を考える。<InlineMath math="\alpha = x + y\sqrt{d} \in \mathbb{Z}[\sqrt{d}]" /> に対し</p>
                <BlockMath math="N(\alpha) = x^2 - dy^2 = (x + y\sqrt{d})(x - y\sqrt{d}) = \alpha\alpha'" />
                <p className="mt-2">を <InlineMath math="\alpha" /> の<b>ノルム（norm）</b>という。ここで <InlineMath math="\alpha' = x - y\sqrt{d}" /> は <InlineMath math="\alpha" /> の共役（Definition 8.4-2）である。</p>

            </ContentBox>

            <ContentBox type="example" title="Example 9.1-3 (ノルムの計算)">
                <p>(1) <InlineMath math="N(3 + 2\sqrt{2}) = 9 - 2 \cdot 4 = 1" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="N(1 + \sqrt{2}) = 1 - 2 = -1" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="N(5 + 2\sqrt{3}) = 25 - 3 \cdot 4 = 13" /> である。</p>
                <p className="mt-2">ペル方程式の解は、ノルムが <InlineMath math="1" /> の元 <InlineMath math="x + y\sqrt{d}" /> と同じものである。</p>

            </ContentBox>

            <p>
                ノルムは掛け算と両立します。これが、解から新しい解を作る仕組みです。
            </p>

            <ContentBox type="proposition" title="Proposition 9.1-2 (ノルムの乗法性)">
                <p><InlineMath math="\alpha, \beta \in \mathbb{Z}[\sqrt{d}]" /> ならば <InlineMath math="\alpha\beta \in \mathbb{Z}[\sqrt{d}]" /> であり</p>
                <BlockMath math="N(\alpha\beta) = N(\alpha)N(\beta)" />
                <p className="mt-2">が成り立つ。成分で書くと、整数 <InlineMath math="a, b, c, e" /> について</p>
                <BlockMath math="(a^2 - db^2)(c^2 - de^2) = (ac + dbe)^2 - d(ae + bc)^2" />
                <p className="mt-2">である。この恒等式を<b>ブラーマグプタの恒等式（Brahmagupta's identity）</b>という。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\alpha = a + b\sqrt{d}" />、<InlineMath math="\beta = c + e\sqrt{d}" /> とすると</p>
                <BlockMath math="\alpha\beta = (ac + dbe) + (ae + bc)\sqrt{d}" />
                <p className="mt-2">であり、係数は整数なので <InlineMath math="\alpha\beta \in \mathbb{Z}[\sqrt{d}]" /> である。共役は積を保つ（Lemma 8.4-2）ので <InlineMath math="(\alpha\beta)' = \alpha'\beta'" /> であり</p>
                <BlockMath math="N(\alpha\beta) = \alpha\beta(\alpha\beta)' = \alpha\alpha' \cdot \beta\beta' = N(\alpha)N(\beta)" />
                <p className="mt-2">である。両辺を成分で書いたものがブラーマグプタの恒等式である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ノルムが <InlineMath math="1" /> の元を掛け合わせると、ノルムはまた <InlineMath math="1" /> になります。
            </p>

            <ContentBox type="example" title="Example 9.1-4 (解の積)">
                <p><InlineMath math="(3 + 2\sqrt{2})^2 = 9 + 12\sqrt{2} + 8 = 17 + 12\sqrt{2}" /> であり、Proposition 9.1-2 より <InlineMath math="N(17 + 12\sqrt{2}) = N(3 + 2\sqrt{2})^2 = 1" /> である。こうして Example 9.1-1 の解 <InlineMath math="(17, 12)" /> が解 <InlineMath math="(3, 2)" /> から得られる。</p>

            </ContentBox>

            <p>
                この操作をくり返せば、解はいくらでも作れます。
            </p>

            <ContentBox type="proposition" title="Proposition 9.1-3 (正の解の無限性)">
                <p>ペル方程式 <InlineMath math="x^2 - dy^2 = 1" /> が正の解を一つもてば、正の解は無限に存在する。</p>

            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="(x, y)" /> を正の解とし、<InlineMath math="\varepsilon = x + y\sqrt{d}" /> とおく。<InlineMath math="x, y \geq 1" /> より <InlineMath math="\varepsilon \geq 1 + \sqrt{d} > 1" /> である。<InlineMath math="n \geq 1" /> について <InlineMath math="\varepsilon^n = x_n + y_n\sqrt{d}" /> と書くと、二項定理で展開した各項の係数は正の整数なので、<InlineMath math="x_n, y_n" /> は正の整数である。Proposition 9.1-2 より <InlineMath math="N(\varepsilon^n) = N(\varepsilon)^n = 1" /> なので、<InlineMath math="(x_n, y_n)" /> は正の解である。</p>
                <p className="mt-2"><InlineMath math="\varepsilon > 1" /> より <InlineMath math="\varepsilon < \varepsilon^2 < \varepsilon^3 < \cdots" /> は互いに異なる。<InlineMath math="x + y\sqrt{d}" /> の表示は一意（Lemma 8.4-1）なので、組 <InlineMath math="(x_n, y_n)" /> も互いに異なる。よって正の解は無限に存在する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                ペル方程式の研究には、長い歴史があります。
            </p>

            <ContentBox type="remark" title="ペル方程式の歴史">
                <p>この方程式の研究は古代インドにさかのぼります。7世紀のブラーマグプタは Proposition 9.1-2 の恒等式を使って解から新しい解を作る方法を知っており、12世紀のバースカラ2世は「チャクラヴァーラ法」と呼ばれる解法で <InlineMath math="x^2 - 61y^2 = 1" /> のような難しい場合も解きました。ヨーロッパでは1657年にフェルマーが <InlineMath math="d = 61" /> などを挑戦問題として出し、ブラウンカーやウォリスが解法を与えました。「ペル方程式」という名前は、オイラーがこの解法を誤ってイギリスの数学者ペルのものとしたことに由来し、ペル自身はこの方程式にほとんど関わっていません。</p>

            </ContentBox>


            <p className="leading-relaxed">
                以上で「ペル方程式の定式化」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §9.2 では「連分数による基本解の構成」を扱います。
            </p>

            <ContentBox type="note" title="§9.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>平方数でない正の整数 <InlineMath math="d" /> について <InlineMath math="x^2 - dy^2 = 1" /> の整数解を求める問題をペル方程式という。<InlineMath math="(\pm 1, 0)" /> が自明な解である。</li>
                    <li><InlineMath math="d" /> が平方数なら自明な解しかない（Proposition 9.1-1）。</li>
                    <li><InlineMath math="N(x + y\sqrt{d}) = x^2 - dy^2" /> をノルムといい、<InlineMath math="N(\alpha\beta) = N(\alpha)N(\beta)" /> が成り立つ（ブラーマグプタの恒等式、Proposition 9.1-2）。</li>
                    <li>正の解 <InlineMath math="(x, y)" /> があれば、<InlineMath math="(x + y\sqrt{d})^n" /> により正の解が無限に得られる（Proposition 9.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
