import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SteepestDescent() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第6章までは、最適解が満たすべき条件を調べました。この章からは、最適解を実際に計算する算法を調べます。まず、関数の値と勾配だけを使う<b>一階法</b>を扱います。一階法は、ヘッセ行列を計算も保存もしなくてよいので、変数の数が非常に多い問題にも使えます。</p>

            <p className="leading-relaxed">この節では、最も基本的な一階法である最急降下法を導入し、目的関数が凸で滑らかなとき、関数値が <InlineMath math="O(1/k)" /> の速さで最小値に近づくことを証明します。ここで、<InlineMath math="O(1/k)" /> は、反復回数 <InlineMath math="k" /> に対して、誤差が <InlineMath math="1/k" /> の定数倍以下で抑えられることを表す、ランダウの記号です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">最急降下法の定義</h2>

            <p className="leading-relaxed">目的関数 <InlineMath math="f : \mathbb{R}^n \to \mathbb{R}" /> が微分可能なとき、点 <InlineMath math="x" /> から、負の勾配の向きに進むと、<InlineMath math="f" /> の値は減ります。実際、方向 <InlineMath math="d" /> への方向微分は <InlineMath math="\nabla f(x)^{\top} d" /> で、<InlineMath math="d = -\nabla f(x)" /> のとき <InlineMath math="-\|\nabla f(x)\|^2 < 0" /> です。長さが同じ方向のうち、方向微分が最も小さいのが、この方向です（コーシー・シュワルツの不等式）。これを繰り返す算法が、最急降下法です。</p>

            <ContentBox type="definition" title="Definition 7.1-1 (最急降下法)">
                <p>初期点 <InlineMath math="x_0" /> と、ステップ幅 <InlineMath math="\alpha_k > 0" /> に対し、次の反復で点列 <InlineMath math="x_k" /> を定める算法を、<b>最急降下法</b>（勾配降下法、gradient descent）という。</p>
                <BlockMath math="x_{k+1} = x_k - \alpha_k \nabla f(x_k)" />
                <p>ステップ幅が <InlineMath math="k" /> によらない定数のとき、これを<b>固定ステップ幅</b>という。<InlineMath math="\nabla f(x_k) = 0" /> となれば、算法を停止する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-1 (2 次関数への適用)">
                <p><InlineMath math="f(x) = \tfrac{1}{2} (x_1^2 + 4 x_2^2)" /> は、<InlineMath math="\nabla f(x) = (x_1, 4 x_2)" /> である。<InlineMath math="\alpha_k = 1/4" />、<InlineMath math="x_0 = (4, 1)" /> とすると、<InlineMath math="x_{k+1} = (3 x_{k,1} / 4, \, 0)" /> となる。したがって、<InlineMath math="x_1 = (3, 0)" />、<InlineMath math="x_2 = (9/4, 0)" /> で、<InlineMath math="x_k = (4 (3/4)^k, 0)" />（<InlineMath math="k \ge 1" />）である。この点列は最小点 <InlineMath math="0" /> に収束する。</p>
            </ContentBox>

            <p className="leading-relaxed">ステップ幅は、大きすぎると、関数の値が増えて発散します。小さすぎると、収束が遅くなります。適切なステップ幅の目安を与えるのが、次の補題です。ここで、<InlineMath math="f" /> が <InlineMath math="L" />-滑らかであるとは、Definition 5.2-1 の 2 つ目の不等式が成り立つことをいいます。</p>

            <ContentBox type="lemma" title="Lemma 7.1-1 (降下補題)">
                <p><InlineMath math="f" /> が <InlineMath math="L" />-滑らかならば、任意の <InlineMath math="x" /> とステップ幅 <InlineMath math="\alpha > 0" /> について、次が成り立つ。</p>
                <BlockMath math="f(x - \alpha \nabla f(x)) \le f(x) - \alpha \left( 1 - \frac{\alpha L}{2} \right) \|\nabla f(x)\|^2" />
                <p>特に、<InlineMath math="\alpha = 1/L" /> のとき、次が成り立つ。</p>
                <BlockMath math="f\left(x - \tfrac{1}{L} \nabla f(x)\right) \le f(x) - \frac{1}{2L} \|\nabla f(x)\|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Definition 5.2-1 の滑らかさの不等式で、<InlineMath math="y = x - \alpha \nabla f(x)" /> とおくと、<InlineMath math="y - x = -\alpha \nabla f(x)" /> なので、次を得る。</p>
                <BlockMath math="f(y) \le f(x) - \alpha \|\nabla f(x)\|^2 + \frac{L \alpha^2}{2} \|\nabla f(x)\|^2" />
                <p className="mt-2">これを整理すると、1 つ目の不等式になる。<InlineMath math="\alpha = 1/L" /> を代入すると、<InlineMath math="1 - \alpha L / 2 = 1/2" /> なので、2 つ目の不等式になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Lemma 7.1-1 から、<InlineMath math="0 < \alpha < 2/L" /> ならば、勾配が 0 でない限り、関数値が真に減ることが分かります。数値例で、補題の不等式を確かめます。</p>

            <ContentBox type="example" title="Example 7.1-2 (降下補題の確認)">
                <p>Example 7.1-1 の関数は、ヘッセ行列が <InlineMath math="\operatorname{diag}(1, 4)" /> なので、<InlineMath math="L = 4" /> で滑らかである。<InlineMath math="x = (4, 1)" /> では、<InlineMath math="f(x) = 10" />、<InlineMath math="\nabla f(x) = (4, 4)" />、<InlineMath math="\|\nabla f(x)\|^2 = 32" /> である。<InlineMath math="\alpha = 1/4" /> で進んだ先は <InlineMath math="(3, 0)" /> で、<InlineMath math="f = 4.5" /> である。補題の右辺は <InlineMath math="10 - 32/8 = 6" /> で、<InlineMath math="4.5 \le 6" /> が成り立つ。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">凸関数での収束</h2>

            <p className="leading-relaxed">降下補題から、固定ステップ幅 <InlineMath math="1/L" /> の最急降下法が、凸で滑らかな関数の最小値に収束する速さを、評価できます。次の定理は、反復の回数 <InlineMath math="k" /> に対して、関数値の誤差が <InlineMath math="1/k" /> の速さで減ることを主張します。</p>

            <ContentBox type="theorem" title="Theorem 7.1-1 (凸関数の最急降下法の収束)">
                <p><InlineMath math="f" /> が凸で <InlineMath math="L" />-滑らかで、最小点 <InlineMath math="x^{*}" /> をもつとする。ステップ幅 <InlineMath math="\alpha_k = 1/L" /> の最急降下法について、すべての <InlineMath math="k \ge 1" /> で、次が成り立つ。</p>
                <BlockMath math="f(x_k) - f(x^{*}) \le \frac{L \|x_0 - x^{*}\|^2}{2k}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 7.1-1 により、<InlineMath math="f(x_{i+1}) \le f(x_i) - \frac{1}{2L} \|\nabla f(x_i)\|^2" /> である。凸性（Theorem 5.2-2）により、<InlineMath math="f(x_i) \le f(x^{*}) + \nabla f(x_i)^{\top} (x_i - x^{*})" /> なので、次を得る。</p>
                <BlockMath math="f(x_{i+1}) - f(x^{*}) \le \nabla f(x_i)^{\top} (x_i - x^{*}) - \frac{1}{2L} \|\nabla f(x_i)\|^2" />
                <p className="mt-2"><InlineMath math="x_{i+1} - x^{*} = x_i - x^{*} - \nabla f(x_i)/L" /> の長さの 2 乗を展開すると、右辺は、次のように書ける。</p>
                <BlockMath math="\frac{L}{2} \left( \|x_i - x^{*}\|^2 - \|x_{i+1} - x^{*}\|^2 \right)" />
                <p className="mt-2"><InlineMath math="i = 0, \ldots, k-1" /> で和をとると、右辺は打ち消し合い、次を得る。</p>
                <BlockMath math="\sum_{i=1}^{k} \left( f(x_i) - f(x^{*}) \right) \le \frac{L}{2} \|x_0 - x^{*}\|^2" />
                <p className="mt-2">Lemma 7.1-1 により <InlineMath math="f(x_i)" /> は単調に減少するので、左辺は <InlineMath math="k (f(x_k) - f(x^{*}))" /> 以上である。両辺を <InlineMath math="k" /> で割ると、主張を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">Theorem 7.1-1 の評価を、Example 7.1-1 の関数に当てはめて、確かめます。</p>

            <ContentBox type="example" title="Example 7.1-3 (収束の評価の確認)">
                <p>Example 7.1-1 では、<InlineMath math="L = 4" />、<InlineMath math="\|x_0 - x^{*}\|^2 = 17" /> で、定理の上界は <InlineMath math="34/k" /> である。実際の値は <InlineMath math="f(x_k) = \tfrac{1}{2} \cdot 16 (3/4)^{2k} = 8 (9/16)^k" /> で、<InlineMath math="k = 1" /> で <InlineMath math="4.5 \le 34" />、<InlineMath math="k = 5" /> で <InlineMath math="8 (9/16)^5 \approx 0.45 \le 6.8" /> である。実際の収束は、上界よりはるかに速い。次の節で、強凸な関数では、誤差が指数関数的に減ることを示す。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">直線探索によるステップ幅</h2>

            <p className="leading-relaxed">実際の問題では、滑らかさの定数 <InlineMath math="L" /> が分からないことが多くあります。そのときは、各反復で、関数の値が十分に減るステップ幅を、試行錯誤で探します。これを<b>直線探索</b>（line search）といい、減少の目安を与えるのが、次のアルミホ条件です。</p>

            <ContentBox type="definition" title="Definition 7.1-2 (アルミホ条件)">
                <p>定数 <InlineMath math="c \in (0, 1)" /> に対し、ステップ幅 <InlineMath math="\alpha" /> が、次を満たすとき、<InlineMath math="\alpha" /> は点 <InlineMath math="x" /> で<b>アルミホ条件</b>（Armijo condition、十分減少条件）を満たすという。</p>
                <BlockMath math="f(x - \alpha \nabla f(x)) \le f(x) - c \alpha \|\nabla f(x)\|^2" />
                <p>初期値 <InlineMath math="\alpha_0" /> から始め、条件を満たすまで <InlineMath math="\alpha \leftarrow \beta \alpha" />（<InlineMath math="\beta \in (0, 1)" />）と縮める方法を、<b>バックトラッキング</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.1-4 (バックトラッキングの動作)">
                <p>Example 7.1-1 の関数、<InlineMath math="x = (4, 1)" />、<InlineMath math="c = 0.5" />、<InlineMath math="\beta = 0.5" />、<InlineMath math="\alpha_0 = 1" /> とする。<InlineMath math="\alpha = 1" /> では、<InlineMath math="(0, -3)" /> に進み、<InlineMath math="f = 18" /> で、条件の右辺 <InlineMath math="10 - 16 = -6" /> を満たさない。<InlineMath math="\alpha = 1/2" /> では <InlineMath math="(2, -1)" />、<InlineMath math="f = 4" /> で、右辺 <InlineMath math="10 - 8 = 2" /> を満たさない。<InlineMath math="\alpha = 1/4" /> では <InlineMath math="(3, 0)" />、<InlineMath math="f = 4.5" /> で、右辺 <InlineMath math="10 - 4 = 6" /> を満たす。よって、<InlineMath math="\alpha = 1/4" /> が採用される。</p>
            </ContentBox>

            <p className="leading-relaxed">バックトラッキングが必ず終わることは、降下補題から分かります。</p>

            <ContentBox type="proposition" title="Proposition 7.1-1 (バックトラッキングの停止)">
                <p><InlineMath math="f" /> が <InlineMath math="L" />-滑らかで、<InlineMath math="\nabla f(x) \ne 0" /> ならば、<InlineMath math="0 < \alpha \le 2(1 - c)/L" /> を満たすすべての <InlineMath math="\alpha" /> は、アルミホ条件を満たす。特に、バックトラッキングは有限回で終わり、採用されるステップ幅は、<InlineMath math="\min \{ \alpha_0, \, 2 \beta (1 - c)/L \}" /> 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Lemma 7.1-1 により、<InlineMath math="f(x - \alpha \nabla f(x)) \le f(x) - \alpha (1 - \alpha L / 2) \|\nabla f(x)\|^2" /> である。<InlineMath math="\alpha \le 2(1-c)/L" /> ならば <InlineMath math="1 - \alpha L/2 \ge c" /> なので、アルミホ条件が成り立つ。バックトラッキングで、直前の候補 <InlineMath math="\alpha / \beta" /> が条件を満たさなかったとすると、<InlineMath math="\alpha / \beta > 2(1-c)/L" /> で、<InlineMath math="\alpha > 2 \beta (1-c)/L" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">アルミホ条件のもとでも、Theorem 7.1-1 と同じ形の評価が得られます。最急降下法の性質を、備考にまとめます。</p>

            <ContentBox type="remark" title="最急降下法の限界">
                <p>Theorem 7.1-1 の収束は、<InlineMath math="1/k" /> の速さです。誤差を 100 分の 1 にするには、およそ 100 倍の反復が必要です。また、条件数が大きい（等高線が細長い）問題では、反復がジグザグに進み、収束が遅くなります。この問題を改善するのが、次の節以降の、強凸性を使った解析、共役勾配法、加速勾配法です。なお、<InlineMath math="1/k" /> の評価は、<InlineMath math="f" /> が凸でない場合、成り立ちません。そのときは、勾配の大きさ <InlineMath math="\displaystyle \min_{i \le k} \|\nabla f(x_i)\|" /> が 0 に近づくことだけが、一般に示せます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、最急降下法を導入し、降下補題と、ステップ幅を決める方法を学びました。</p>

            <ContentBox type="note" title="§7.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最急降下法は、<InlineMath math="x_{k+1} = x_k - \alpha_k \nabla f(x_k)" /> で定まる。<InlineMath math="L" />-滑らかな関数では、ステップ幅 <InlineMath math="1/L" /> で、関数値が <InlineMath math="\|\nabla f\|^2 / (2L)" /> 以上減る（降下補題）。</li>
                    <li>凸で <InlineMath math="L" />-滑らかな関数では、<InlineMath math="f(x_k) - f(x^{*}) \le L \|x_0 - x^{*}\|^2 / (2k)" /> である。</li>
                    <li>アルミホ条件とバックトラッキングで、<InlineMath math="L" /> が未知でも、ステップ幅を自動で決められる。</li>
                </ul>
            </ContentBox>

        </section>
    );
}
