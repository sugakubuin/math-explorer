import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function Content4_15_2_1() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">表現は、群の元ごとに1つの行列を与えるので、情報の量がとても多い対象です。しかも、基底を取り替えると行列は変わってしまいます。ところが、行列のトレースは基底の取り方によりません。しかも驚くべきことに、トレースという1つの数を群の元ごとに記録するだけで、表現は同値を除いて完全に決まります。この章では、この指標の理論を組み立てます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指標の定義</h2>

            <p className="leading-relaxed">行列の固有値の和であるトレースを、群の元の関数とみなします。</p>

            <ContentBox type="definition" title="Definition 2.1-1 (指標)">
                <p>表現 <InlineMath math="\rho : G \to GL(V)" /> に対し、関数</p>
                <BlockMath math="\chi_V(g) = \mathrm{tr}\, \rho(g)" />
                <p className="mt-2">を <InlineMath math="\rho" /> の<b>指標</b>（character）という。<InlineMath math="\chi_{\rho}" /> とも書く。既約表現の指標を<b>既約指標</b>という。一般に、各共役類の上で一定な <InlineMath math="G" /> 上の複素数値関数を<b>類関数</b>（class function）という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.1-1 (置換表現の指標)">
                <p>置換表現 <InlineMath math="\mathbb{C}[X]" /> では、表現行列の対角成分が <InlineMath math="1" /> になるのは <InlineMath math="gx = x" /> の場合だから、指標の値は <InlineMath math="g" /> の不動点の個数である。<InlineMath math="S_3" /> では、単位元、互換、3次巡回置換の順に値は <InlineMath math="(3, 1, 0)" /> になる。<InlineMath math="\mathbb{C}^3 = L \oplus W" /> だから、<InlineMath math="W" /> の指標は <InlineMath math="(2, 0, -1)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">トレースは基底の取り方によらないので、同値な表現の指標は一致します。また <InlineMath math="\mathrm{tr}(BAB^{-1}) = \mathrm{tr}\, A" /> から、指標は共役な元の上で同じ値をとります。したがって指標は、共役類ごとの値の表として書けます。指標の値について、さらに次の性質があります。</p>

            <ContentBox type="proposition" title="Proposition 2.1-1 (指標の基本性質)">
                <p><InlineMath math="V" /> を <InlineMath math="n" /> 次の表現、<InlineMath math="\chi = \chi_V" /> とする。</p>
                <p className="mt-2">(1) <InlineMath math="\chi(e) = n" /> であり、<InlineMath math="\chi(h g h^{-1}) = \chi(g)" /> である。</p>
                <p className="mt-2">(2) 次が成り立つ。</p>
                <BlockMath math="\chi(g^{-1}) = \overline{\chi(g)}" />
                <p className="mt-2">(3) <InlineMath math="|\chi(g)| \leq n" /> であり、等号が成り立つのは <InlineMath math="\rho(g)" /> がスカラー倍のときに限る。特に <InlineMath math="\chi(g) = n" /> と <InlineMath math="\rho(g) = \mathrm{id}" /> は同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) は単位行列のトレースと、トレースの相似不変性である。</p>
                <p className="mt-2">(2) Proposition 1.3-1 により <InlineMath math="\rho(g)" /> はユニタリにできるので、対角化できる（2-1 線形代数学II の Theorem 11.4-1）。固有値 <InlineMath math="\lambda_1, \ldots, \lambda_n" /> は、<InlineMath math="g" /> の位数が有限だから 1 の冪根である。よって <InlineMath math="\lambda_i^{-1} = \overline{\lambda_i}" /> であり、両辺の和をとればよい。</p>
                <p className="mt-2">(3) 三角不等式により <InlineMath math="|\lambda_1 + \cdots + \lambda_n| \leq n" /> である。等号は、すべての <InlineMath math="\lambda_i" /> が等しいときに限る。このとき対角化した行列はスカラー行列である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">性質の (3) は、指標の値の大きさを見るだけで、その元がスカラーとして働くかどうかが分かることを述べています。この事実は、群の中心や正規部分群を指標表から読み取るときに使います。前の例の2次の表現で、固有値と値の関係を確かめます。</p>

            <ContentBox type="example" title="Example 2.1-2 (3次対称群の2次表現での確認)">
                <p><InlineMath math="W" /> において、3次巡回置換の固有値は <InlineMath math="\omega, \omega^2" /> なので、指標は <InlineMath math="\omega + \omega^2 = -1" /> である。互換の固有値は <InlineMath math="1, -1" /> で、指標は <InlineMath math="0" /> である。どちらの絶対値も次数 <InlineMath math="2" /> より小さく、<InlineMath math="\rho(g)" /> はスカラー倍でない。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">表現の操作と指標</h2>

            <p className="leading-relaxed">前の章で作った新しい表現の指標は、もとの指標から簡単に計算できます。指標が強力な道具である理由の1つです。</p>

            <ContentBox type="proposition" title="Proposition 2.1-2 (直和、テンソル積、双対の指標)">
                <p><InlineMath math="V, W" /> を表現とする。</p>
                <p className="mt-2">(1) 直和とテンソル積について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \chi_{V \oplus W} &= \chi_V + \chi_W, \\ \chi_{V \otimes W} &= \chi_V \, \chi_W \end{aligned}" />
                <p className="mt-2">(2) 双対と線形写像の空間について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \chi_{V^{*}} &= \overline{\chi_V}, \\ \chi_{\mathrm{Hom}(V, W)} &= \overline{\chi_V} \, \chi_W \end{aligned}" />
                <p className="mt-2">(3) 対称積と交代積について、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} \chi_{S^2 V}(g) &= \frac{\chi_V(g)^2 + \chi_V(g^2)}{2}, \\ \chi_{\Lambda^2 V}(g) &= \frac{\chi_V(g)^2 - \chi_V(g^2)}{2} \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="g" /> を固定し、<InlineMath math="V" /> の固有ベクトルの基底 <InlineMath math="v_i" />（固有値 <InlineMath math="\lambda_i" />）と、<InlineMath math="W" /> の固有ベクトルの基底 <InlineMath math="w_j" />（固有値 <InlineMath math="\mu_j" />）をとる。</p>
                <p className="mt-2">(1) 直和の固有値は <InlineMath math="\lambda_i" /> と <InlineMath math="\mu_j" /> を合わせたもの、テンソル積では <InlineMath math="v_i \otimes w_j" /> の固有値が <InlineMath math="\lambda_i \mu_j" /> である。</p>
                <p className="mt-2">(2) 双対基底 <InlineMath math="v_i^{*}" /> の固有値は <InlineMath math="\lambda_i^{-1} = \overline{\lambda_i}" /> である。あとは <InlineMath math="\mathrm{Hom}(V, W) \cong V^{*} \otimes W" /> と (1) による。</p>
                <p className="mt-2">(3) <InlineMath math="S^2 V" /> の固有値は <InlineMath math="\lambda_i \lambda_j" />（<InlineMath math="i \leq j" />）、<InlineMath math="\Lambda^2 V" /> では <InlineMath math="i < j" /> のものである。和を計算すると</p>
                <BlockMath math="\sum_{i < j} \lambda_i \lambda_j = \frac{(\sum_i \lambda_i)^2 - \sum_i \lambda_i^2}{2}" />
                <p className="mt-2">となり、<InlineMath math="\displaystyle \sum_i \lambda_i^2 = \chi_V(g^2)" /> である。<InlineMath math="S^2 V" /> の値は、これに <InlineMath math="\displaystyle \sum_i \lambda_i^2" /> を加えたものである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">指標の計算だけで、表現の分解を推測できるようになります。</p>

            <ContentBox type="example" title="Example 2.1-3 (テンソル積の分解)">
                <p><InlineMath math="\chi_W = (2, 0, -1)" /> だから <InlineMath math="\chi_{W \otimes W} = (4, 0, 1)" /> である。これは自明指標 <InlineMath math="(1, 1, 1)" />、符号指標 <InlineMath math="(1, -1, 1)" />、<InlineMath math="\chi_W" /> の和に等しい。また (3) から <InlineMath math="\chi_{S^2 W} = (3, 1, 0)" />、<InlineMath math="\chi_{\Lambda^2 W} = (1, -1, 1)" /> であり、<InlineMath math="\Lambda^2 W" /> は符号表現である。</p>
            </ContentBox>

            <p className="leading-relaxed">ここでは、指標の値を見比べて分解を見つけました。分解が一意であることと、重複度を公式で求められることは、次の節の直交関係が保証します。そのとき、指標の一致が表現の同値を意味することも分かります。</p>

            <ContentBox type="remark" title="指標は行列式を含まない情報も復元する">
                <p><InlineMath math="\chi(g)" /> だけでは <InlineMath math="\rho(g)" /> の固有値は分かりませんが、すべての冪 <InlineMath math="g^k" /> の指標の値が分かれば、固有値の冪和がすべて分かるので、固有値は重複度も含めて決まります。指標は群全体の関数として与えられるので、この情報は自動的に含まれています。指標が表現を決定することの、直感的な理由の1つです。</p>
            </ContentBox>

            <p className="leading-relaxed">指標という関数に置き換えることで、行列の組の情報が、共役類の個数だけの数の組に圧縮されました。圧縮しても情報が失われないことを示すのが、次の目標です。</p>

            <ContentBox type="note" title="§2.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>指標は表現行列のトレースであり、類関数である。</li>
                    <li><InlineMath math="\chi(g^{-1}) = \overline{\chi(g)}" /> であり、<InlineMath math="|\chi(g)| \leq \chi(e)" /> である。</li>
                    <li>直和は和、テンソル積は積、双対は複素共役に対応する。</li>
                    <li>対称積と交代積の指標は、<InlineMath math="\chi(g)" /> と <InlineMath math="\chi(g^2)" /> で表される。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
