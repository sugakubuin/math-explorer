import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CellDecompositionAndEulerCharacteristic() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">立体の頂点・辺・面の個数の交代和が2になるというオイラーの多面体公式は、位相幾何学の出発点の1つです。本節では、これを一般の有限 CW 複体に拡張し、オイラー標数として定義します。胞体の個数を数えるだけの量ですが、積や商との相性がよく、閉曲面を区別する手がかりにもなります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">オイラー標数の定義</h2>

            <p className="leading-relaxed">胞体分割の自由度（§1.2 備考）にかかわらず、胞体の個数の交代和は、分割によらない量になることが期待されます。まず、与えられた分割に対して、この量を定義します。</p>

            <ContentBox type="definition" title="Definition 1.4-1 (オイラー標数)">
                <p>有限 CW 複体 <InlineMath math="X" /> の <InlineMath math="n" /> 次元胞体の個数を <InlineMath math="c_n" /> とするとき、次の整数を、<b>オイラー標数（Euler characteristic）</b>といい、<InlineMath math="\chi(X)" /> と書く。</p>
                <BlockMath math="\chi(X) = \sum_{n \ge 0} (-1)^n c_n" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.4-1 (オイラー標数の例)">
                <p>(1) 標準分割（Example 1.1-2）の球面 <InlineMath math="S^n" /> は、<InlineMath math="c_0 = c_n = 1" /> なので、<InlineMath math="\chi(S^n) = 1 + (-1)^n" /> である。Proposition 1.2-1 の分割で数えても、<InlineMath math="\displaystyle \sum_{k=0}^n 2(-1)^k = 1 + (-1)^n" /> のように、同じ値になる。</p>
                <p>(2) 実射影空間は、<InlineMath math="c_0 = \cdots = c_n = 1" /> なので、<InlineMath math="\displaystyle \chi(\mathbb{R}P^n) = \sum_{k=0}^n (-1)^k" /> で、<InlineMath math="n" /> が偶数なら <InlineMath math="1" />、奇数なら <InlineMath math="0" /> である。</p>
                <p>(3) 複素射影空間 <InlineMath math="\mathbb{C}P^n" /> は、偶数次元の胞体が <InlineMath math="n + 1" /> 個なので、<InlineMath math="\chi(\mathbb{C}P^n) = n + 1" /> である。</p>
                <p>(4) 閉区間は、<InlineMath math="2 - 1 = 1" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">例 (1) のように、異なる分割でも同じ値になることが、一般に成り立ちます（Remark で述べるとおり、第4章と第5章で証明します）。ここでは、与えられた分割に対する計算規則を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">積・商・楔和のオイラー標数</h2>

            <p className="leading-relaxed">前節の積 CW 複体では、胞体の次元が足し合わされるので、オイラー標数は、積になります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-1 (積のオイラー標数)">
                <p>有限 CW 複体 <InlineMath math="X, Y" /> について、次が成り立つ。</p>
                <BlockMath math="\chi(X \times Y) = \chi(X)\, \chi(Y)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="X, Y" /> の <InlineMath math="p" /> 次元、<InlineMath math="q" /> 次元の胞体の個数を、それぞれ <InlineMath math="c_p, d_q" /> とする。Proposition 1.3-3 より、<InlineMath math="X \times Y" /> の <InlineMath math="n" /> 次元胞体の個数は、<InlineMath math="\displaystyle \sum_{p+q=n} c_p d_q" /> である。よって次を得る。</p>
                <BlockMath math="\begin{aligned} \chi(X \times Y) &= \sum_{n} (-1)^n \sum_{p+q=n} c_p d_q \\ &= \Bigl(\sum_p (-1)^p c_p\Bigr) \Bigl(\sum_q (-1)^q d_q\Bigr) \end{aligned}" />
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">積の公式を、具体的な空間に適用します。</p>

            <ContentBox type="example" title="Example 1.4-2 (積のオイラー標数の例)">
                <p><InlineMath math="\chi(T^2) = \chi(S^1)^2 = 0" />、<InlineMath math="\chi(S^2 \times S^2) = 2 \cdot 2 = 4" /> である。一般に、<InlineMath math="\chi(S^n \times S^m) = (1 + (-1)^n)(1 + (-1)^m)" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、部分複体と商の関係を調べます。</p>

            <ContentBox type="proposition" title="Proposition 1.4-2 (商と楔和のオイラー標数)">
                <p>(1) <InlineMath math="(X, A)" /> を、<InlineMath math="A \ne \emptyset" /> の有限 CW 対とすると、次が成り立つ。</p>
                <BlockMath math="\chi(X) = \chi(A) + \chi(X/A) - 1" />
                <p>(2) 基点をもつ有限 CW 複体 <InlineMath math="X, Y" /> について、次が成り立つ。</p>
                <BlockMath math="\chi(X \vee Y) = \chi(X) + \chi(Y) - 1" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Proposition 1.3-2 より、<InlineMath math="X/A" /> の胞体は、<InlineMath math="*" /> と、<InlineMath math="X" /> の胞体のうち <InlineMath math="A" /> に含まれないものである。したがって、<InlineMath math="X" /> の胞体の個数の交代和は、<InlineMath math="A" /> の胞体と、<InlineMath math="A" /> の外の胞体に分けられ、<InlineMath math="\chi(X/A) = 1 + (\chi(X) - \chi(A))" /> となる。</p>
                <p>(2) <InlineMath math="X \vee Y" /> の胞体は、Example 1.3-3 (3) より、<InlineMath math="X, Y" /> の胞体から、基点（0次元胞体）を除いて、新たな0次元胞体を1個加えたものである。したがって、<InlineMath math="\chi(X \vee Y) = (\chi(X) - 1) + (\chi(Y) - 1) + 1" /> となり、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">具体例で確かめます。</p>

            <ContentBox type="example" title="Example 1.4-3 (楔和のオイラー標数)">
                <p><InlineMath math="\chi(S^1 \vee S^1) = 0 + 0 - 1 = -1" /> で、実際、0次元胞体1個、1次元胞体2個の分割から、<InlineMath math="1 - 2 = -1" /> と一致する。また、トーラスの商 <InlineMath math="T^2 / (S^1 \vee S^1) = S^2" /> について、<InlineMath math="\chi(T^2) = -1 + 2 - 1 = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">閉曲面のオイラー標数</h2>

            <p className="leading-relaxed">Proposition 1.2-4 の胞体の個数から、標準的な閉曲面のオイラー標数が、ただちに求まります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-3 (閉曲面のオイラー標数)">
                <p>標準的な閉曲面について、次が成り立つ。</p>
                <BlockMath math="\chi(\Sigma_g) = 2 - 2g, \qquad \chi(N_k) = 2 - k" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 1.2-4 より、<InlineMath math="\Sigma_g" /> は、頂点1個、辺 <InlineMath math="2g" /> 個、面1個なので、<InlineMath math="\chi(\Sigma_g) = 1 - 2g + 1 = 2 - 2g" /> である。同様に、<InlineMath math="N_k" /> は、頂点1個、辺 <InlineMath math="k" /> 個、面1個なので、<InlineMath math="\chi(N_k) = 1 - k + 1 = 2 - k" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">標準的な閉曲面の値を、まとめて確認します。</p>

            <ContentBox type="example" title="Example 1.4-4 (具体的な閉曲面のオイラー標数)">
                <p>球面 <InlineMath math="\chi = 2" />、トーラス <InlineMath math="\chi = 0" />、2人乗りの浮き輪（種数2の曲面）<InlineMath math="\chi = -2" />、実射影平面 <InlineMath math="\chi = 1" />、クラインの壺（<InlineMath math="N_2" />）<InlineMath math="\chi = 0" /> である。トーラスとクラインの壺は、オイラー標数が同じ0であるが、別の曲面である。両者の区別には、向き付け可能性や、ホモロジー群が必要になる（§5.4、§7.1）。</p>
            </ContentBox>

            <p className="leading-relaxed">曲面を貼り合わせて、新しい曲面を作る操作（連結和）に対しても、標準語の連結から、オイラー標数の変化がわかります。</p>

            <ContentBox type="proposition" title="Proposition 1.4-4 (連結和のオイラー標数)">
                <p>標準語 <InlineMath math="w_1, w_2" /> から作られる複体 <InlineMath math="X_{w_1}, X_{w_2}" /> に対し、語を連結して得られる語 <InlineMath math="w_1 w_2" /> から作られる複体 <InlineMath math="X_{w_1 w_2}" />（<b>連結和（connected sum）</b>）について、次が成り立つ。</p>
                <BlockMath math="\chi(X_{w_1 w_2}) = \chi(X_{w_1}) + \chi(X_{w_2}) - 2" />
                <p>特に、<InlineMath math="\Sigma_g \# \Sigma_h = \Sigma_{g+h}" />、<InlineMath math="N_k \# N_l = N_{k+l}" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>標準語の頂点は1つなので、連結した語でも、頂点は1つにまとまる（Proposition 1.2-4 の証明と同じ議論）。辺の個数は、<InlineMath math="E_1 + E_2" />、面は1個である。よって、<InlineMath math="\chi(X_{w_1 w_2}) = 1 - (E_1 + E_2) + 1" /> であり、<InlineMath math="\chi(X_{w_i}) = 2 - E_i" /> より、結論を得る。標準語の連結は、標準語になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">オイラー標数と曲面の分類との関係について、補足します。</p>

            <ContentBox type="remark" title="曲面の分類との関係">
                <p>閉曲面の分類定理は、連結な閉曲面が、球面 <InlineMath math="S^2" />、<InlineMath math="\Sigma_g" />（<InlineMath math="g \ge 1" />）、<InlineMath math="N_k" />（<InlineMath math="k \ge 1" />）のどれかと同相になることを主張します。Proposition 1.4-3 によれば、これらのオイラー標数は <InlineMath math="2, 2-2g, 2-k" /> です。オイラー標数が、胞体分割によらずに位相不変量であることがわかれば、向き付け可能性とあわせて、これらの曲面が、互いに同相でないことが示せます。位相不変性は、第5章の胞体ホモロジーで、オイラー標数をホモロジー群の階数の交代和として表すことで（Theorem 5.3-1 の系）示され、向き付け可能性は、第7章で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>有限 CW 複体のオイラー標数は、胞体の個数の交代和である（Definition 1.4-1）。</li>
                    <li>積のオイラー標数は積になり（Proposition 1.4-1）、商と楔和については、基点の分の補正がつく（Proposition 1.4-2）。</li>
                    <li><InlineMath math="\chi(\Sigma_g) = 2 - 2g" />、<InlineMath math="\chi(N_k) = 2 - k" /> である（Proposition 1.4-3）。</li>
                    <li>連結和では、<InlineMath math="\chi" /> は、和から2を引いた値になる（Proposition 1.4-4）。</li>
                    <li>胞体の個数の交代和が分割によらないことは、ホモロジーを用いて、後の章で示す。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
