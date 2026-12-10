import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ComputationsOfHomology() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">胞体ホモロジー（Theorem 5.3-1）と、胞体境界公式（Theorem 5.2-1）を使って、代表的な空間のホモロジー群を計算します。射影空間では、胞体が各次元に高々1個で、チェイン複体が、次数ごとに <InlineMath math="\mathbb{Z}" /> か0になるので、境界写像の係数だけを決めれば足ります。曲面では、辺の語から係数が決まります。最後に、レンズ空間を導入し、捩れをもつホモロジー群の例を見ます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">射影空間のホモロジー群</h2>

            <p className="leading-relaxed">まず、実射影空間を扱います。<InlineMath math="\mathbb{R}P^n" /> の各次元の胞体 <InlineMath math="e^k" /> の特性写像 <InlineMath math="\Phi : D^k \to \mathbb{R}P^k" />、<InlineMath math="y \mapsto [y : \sqrt{1 - |y|^2}]" /> による基底を <InlineMath math="e^k" /> と書きます（Proposition 1.2-2）。二重被覆 <InlineMath math="p : S^n \to \mathbb{R}P^n" /> は、胞体写像で、Proposition 5.2-2 の基底 <InlineMath math="g^k_\pm" /> に対し、<InlineMath math="p \circ \Phi_+ = \Phi" /> と <InlineMath math="p \circ \Phi_-(y) = \Phi(-y)" /> が成り立ちます。</p>

            <ContentBox type="theorem" title="Theorem 5.4-1 (実射影空間のホモロジー群)">
                <p><InlineMath math="n \ge 1" /> について、<InlineMath math="\mathbb{R}P^n" /> のホモロジー群は、次のとおりである。</p>
                <BlockMath math="H_k(\mathbb{R}P^n) \cong \begin{cases} \mathbb{Z} & (k = 0) \\ \mathbb{Z}/2 & (k \equiv 1 \bmod 2,\ k < n) \\ \mathbb{Z} & (k = n \equiv 1 \bmod 2) \\ 0 & (k \ \text{otherwise}) \end{cases}" />
                <p>すなわち、奇数次 <InlineMath math="k < n" /> で <InlineMath math="\mathbb{Z}/2" />、<InlineMath math="n" /> が奇数のときの <InlineMath math="H_n" /> が <InlineMath math="\mathbb{Z}" />、他の正の次数では 0 である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.2-2 の係数 <InlineMath math="\alpha_k, \beta_k \in \{\pm 1\}" /> について、<InlineMath math="k = 1" /> では <InlineMath math="\alpha_1 = 1" />、<InlineMath math="\beta_1 = -1" /> である。<InlineMath math="k \ge 2" /> では、<InlineMath math="d^2 g^k_+ = 0" /> に、Proposition 5.2-2 (1)(3) を使って展開する。</p>
                <BlockMath math="\begin{aligned} 0 &= \alpha_k (\alpha_{k-1} g^{k-2}_+ + \beta_{k-1} g^{k-2}_-) \\ &\quad - \beta_k (\alpha_{k-1} g^{k-2}_- + \beta_{k-1} g^{k-2}_+) \end{aligned}" />
                <p><InlineMath math="g^{k-2}_+" /> の係数から、<InlineMath math="\alpha_k \alpha_{k-1} = \beta_k \beta_{k-1}" />、すなわち、<InlineMath math="\beta_k / \alpha_k = \beta_{k-1}/\alpha_{k-1}" /> で、帰納的に <InlineMath math="\beta_k = -\alpha_k" /> を得る。</p>
                <p>鎖写像 <InlineMath math="p_\#" /> を用いる。<InlineMath math="p_\# g^k_+ = e^k" />、<InlineMath math="p_\# g^k_- = (-1)^k e^k" /> （<InlineMath math="p \circ \Phi_- = \Phi \circ a_D" /> と、Proposition 5.2-2 (2) の証明による）である。したがって、次が成り立つ。</p>
                <BlockMath math="d_k e^k = p_\# (\alpha_k g^{k-1}_+ + \beta_k g^{k-1}_-) = \alpha_k \bigl(1 + (-1)^k\bigr) e^{k-1}" />
                <p>よって、<InlineMath math="C_k^{CW} = \mathbb{Z}" />（<InlineMath math="0 \le k \le n" />）で、<InlineMath math="d_k" /> は、<InlineMath math="k" /> が奇数のとき0、偶数のとき <InlineMath math="\pm 2" /> である。<InlineMath math="k" /> が偶数（<InlineMath math="k \ge 2" />）のとき、<InlineMath math="d_k" /> は単射なので、<InlineMath math="H_k = 0" /> である。<InlineMath math="k" /> が奇数のとき、<InlineMath math="\ker d_k = \mathbb{Z}" /> で、<InlineMath math="k < n" /> ならば、<InlineMath math="\mathrm{im}\, d_{k+1} = 2\mathbb{Z}" /> なので <InlineMath math="H_k = \mathbb{Z}/2" />、<InlineMath math="k = n" /> ならば <InlineMath math="H_n = \mathbb{Z}" /> である。<InlineMath math="H_0 = \mathbb{Z}" /> は明らか。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">低次元の場合を、具体的に書き下します。</p>

            <ContentBox type="example" title="Example 5.4-1 (低次元の実射影空間)">
                <p>(1) <InlineMath math="\mathbb{R}P^1 \cong S^1" /> は、<InlineMath math="H_0 = H_1 = \mathbb{Z}" /> である。</p>
                <p>(2) <InlineMath math="\mathbb{R}P^2" /> は、<InlineMath math="H_0 = \mathbb{Z}" />、<InlineMath math="H_1 = \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" /> で、Proposition 2.4-5 の計算と一致する。</p>
                <p>(3) <InlineMath math="\mathbb{R}P^3" /> は、<InlineMath math="H_0 = \mathbb{Z}" />、<InlineMath math="H_1 = \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" />、<InlineMath math="H_3 = \mathbb{Z}" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">偶数次元の胞体しかもたない CW 複体では、隣り合う次元の胞体がないので、境界写像が0になります。</p>

            <ContentBox type="proposition" title="Proposition 5.4-1 (偶数次元胞体だけの複体)">
                <p>有限 CW 複体 <InlineMath math="X" /> が、偶数次元の胞体だけからなるならば、<InlineMath math="H_k(X) \cong C_k^{CW}(X)" /> である。特に、<InlineMath math="H_k(X)" /> は、自由アーベル群である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>隣り合う次元の一方が奇数なので、<InlineMath math="C_k^{CW}" /> か <InlineMath math="C_{k\pm 1}^{CW}" /> の一方が0である。よって、すべての <InlineMath math="d_k = 0" /> で、<InlineMath math="H_k^{CW} = C_k^{CW}" /> である。Theorem 5.3-1 により、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">複素射影空間のホモロジー群を求めます。</p>

            <ContentBox type="example" title="Example 5.4-2 (複素射影空間のホモロジー群)">
                <p>複素射影空間 <InlineMath math="\mathbb{C}P^n" /> は、各偶数次元 <InlineMath math="0, 2, \ldots, 2n" /> に、ちょうど1個ずつの胞体をもつ（Proposition 1.2-3）。Proposition 5.4-1 より、<InlineMath math="H_{2k}(\mathbb{C}P^n) \cong \mathbb{Z}" />（<InlineMath math="0 \le k \le n" />）で、奇数次と <InlineMath math="2n" /> を超える次数では 0 である。<InlineMath math="\mathbb{C}P^1 \cong S^2" /> は、Theorem 3.5-3 と一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">曲面とレンズ空間</h2>

            <p className="leading-relaxed">閉曲面のホモロジー群は、Example 5.2-3 の境界写像から、直ちに決まります。</p>

            <ContentBox type="proposition" title="Proposition 5.4-2 (閉曲面のホモロジー群)">
                <p>閉曲面のホモロジー群は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} H_*(\Sigma_g) &: \ \mathbb{Z},\ \mathbb{Z}^{2g},\ \mathbb{Z} \\ H_*(N_k) &: \ \mathbb{Z},\ \mathbb{Z}^{k-1} \oplus \mathbb{Z}/2,\ 0 \end{aligned}" />
                <p>ここで、右辺は、<InlineMath math="H_0, H_1, H_2" /> の順である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Sigma_g" /> では、Example 5.2-3 (2) より、境界写像がすべて0なので、<InlineMath math="H_k = C_k^{CW}" />、つまり <InlineMath math="\mathbb{Z}, \mathbb{Z}^{2g}, \mathbb{Z}" /> である。<InlineMath math="N_k" /> では、<InlineMath math="d_1 = 0" />、<InlineMath math="d_2(g) = 2(g_{a_1} + \cdots + g_{a_k})" /> で、<InlineMath math="d_2" /> は単射なので、<InlineMath math="H_2 = 0" /> である。<InlineMath math="u = g_{a_1} + \cdots + g_{a_k}" /> は、<InlineMath math="\mathbb{Z}^k" /> の基底の一部（<InlineMath math="u, g_{a_2}, \ldots, g_{a_k}" /> が基底）なので、<InlineMath math="H_1 = \mathbb{Z}^k / 2\mathbb{Z} u \cong \mathbb{Z}^{k-1} \oplus \mathbb{Z}/2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">曲面のホモロジー群を、具体例で確認します。</p>

            <ContentBox type="example" title="Example 5.4-3 (曲面の例)">
                <p>(1) <InlineMath math="N_1 = \mathbb{R}P^2" /> は、<InlineMath math="H_1 = \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" /> である。</p>
                <p>(2) クラインの壺 <InlineMath math="N_2" /> は、<InlineMath math="H_1 = \mathbb{Z} \oplus \mathbb{Z}/2" />、<InlineMath math="H_2 = 0" /> で、トーラスの <InlineMath math="H_1 = \mathbb{Z}^2" />、<InlineMath math="H_2 = \mathbb{Z}" /> と異なる。向き付け可能性は、<InlineMath math="H_2" /> が <InlineMath math="\mathbb{Z}" /> か 0 かで検出される。</p>
            </ContentBox>

            <p className="leading-relaxed">次に、3次元の例として、レンズ空間を導入します。<InlineMath math="S^3 = \{(z_1, z_2) \in \mathbb{C}^2 : |z_1|^2 + |z_2|^2 = 1\}" /> に、位数 <InlineMath math="p" /> の巡回群が、作用します。</p>

            <ContentBox type="definition" title="Definition 5.4-1 (レンズ空間)">
                <p><InlineMath math="p \ge 2" />、<InlineMath math="q" /> は <InlineMath math="p" /> と互いに素な整数とし、<InlineMath math="\zeta = e^{2\pi i/p}" /> とする。<InlineMath math="S^3" /> の同値関係 <InlineMath math="(z_1, z_2) \sim (\zeta z_1, \zeta^q z_2)" /> による商空間を、<b>レンズ空間（lens space）</b>といい、<InlineMath math="L(p; q)" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.4-4 (レンズ空間の例)">
                <p><InlineMath math="p = 2" />、<InlineMath math="q = 1" /> のとき、<InlineMath math="(z_1, z_2) \sim (-z_1, -z_2)" /> で、<InlineMath math="L(2; 1) = \mathbb{R}P^3" /> である。一般に、<InlineMath math="L(p; q)" /> は、3次元の閉多様体で、<InlineMath math="S^3 \to L(p; q)" /> は、<InlineMath math="p" /> 重の被覆写像である。</p>
            </ContentBox>

            <p className="leading-relaxed">レンズ空間は、各次元に1個ずつの胞体をもつ CW 構造をもち、そのホモロジー群は、胞体境界公式から決まります。</p>

            <ContentBox type="proposition" title="Proposition 5.4-3 (レンズ空間のホモロジー群)">
                <p>レンズ空間 <InlineMath math="L(p; q)" /> は、0, 1, 2, 3次元の胞体を1個ずつもつ CW 複体で、1骨格は円周、2次元胞体は、次数 <InlineMath math="p" /> の写像で、1骨格に接着される。ホモロジー群は、次のとおりである。</p>
                <BlockMath math="H_*(L(p; q)) : \ \mathbb{Z},\ \mathbb{Z}/p,\ 0,\ \mathbb{Z}" />
                <p>ここで、右辺は、<InlineMath math="H_0, H_1, H_2, H_3" /> の順である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p>円周 <InlineMath math="C = \{z_2 = 0\} \subset S^3" /> に、<InlineMath math="p" /> 個の頂点（1の <InlineMath math="p" /> 乗根）を、等間隔にとり、<InlineMath math="p" /> 本の弧に分ける。偏角 <InlineMath math="\varphi" /> に対し、<InlineMath math="D_\varphi = \{(z_1, z_2) \in S^3 : z_2 = r e^{i\varphi},\ r \ge 0\}" /> は、境界が <InlineMath math="C" /> の2次元の円板である。<InlineMath math="\varphi = 2\pi j/p" />（<InlineMath math="j \in \mathbb{Z}/p" />）の円板 <InlineMath math="D_j" /> を、2次元胞体とし、隣り合う円板の間の領域を、3次元胞体とする。このとき、<InlineMath math="p" /> 個ずつの胞体が、各次元に得られる。</p>
                <p>群 <InlineMath math="\mathbb{Z}/p" /> は、<InlineMath math="C" /> の頂点と弧を、回転で巡回的に置換し、<InlineMath math="D_\varphi" /> を <InlineMath math="D_{\varphi + 2\pi q/p}" /> にうつす。<InlineMath math="q" /> は <InlineMath math="p" /> と互いに素なので、<InlineMath math="D_j" /> も巡回的に置換され、3次元胞体も同様である。作用は、各次元で自由かつ推移的なので、商は、各次元に1個ずつの胞体をもつ CW 複体である。1骨格は、<InlineMath math="C/(\mathbb{Z}/p)" /> で円周である。2次元胞体の境界は、<InlineMath math="C" /> 全体を1周するが、商 <InlineMath math="C \to C/(\mathbb{Z}/p)" /> は <InlineMath math="p" /> 重被覆なので、2次元胞体は、次数 <InlineMath math="p" /> で接着される。</p>
                <p>胞体チェイン複体は、<InlineMath math="C_k^{CW} = \mathbb{Z}" />（<InlineMath math="0 \le k \le 3" />）で、<InlineMath math="d_1 = 0" />、<InlineMath math="d_2 = p" />（Example 5.2-2）である。<InlineMath math="d_2 d_3 = 0" /> で、<InlineMath math="d_2" /> が単射なので、<InlineMath math="d_3 = 0" /> である。よって、<InlineMath math="H_0 = \mathbb{Z}" />、<InlineMath math="H_1 = \mathbb{Z}/p" />、<InlineMath math="H_2 = \ker d_2 = 0" />、<InlineMath math="H_3 = \mathbb{Z}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">得られた結果を、既知の例と照らし合わせます。</p>

            <ContentBox type="example" title="Example 5.4-5 (レンズ空間の例の確認)">
                <p>(1) <InlineMath math="L(2; 1) = \mathbb{R}P^3" /> で、<InlineMath math="\mathbb{Z}, \mathbb{Z}/2, 0, \mathbb{Z}" /> となり、Theorem 5.4-1 と一致する。</p>
                <p>(2) オイラー標数は、<InlineMath math="1 - 1 + 1 - 1 = 0" /> で、ベッチ数の交代和 <InlineMath math="1 - 0 + 0 - 1 = 0" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、ホモロジー群で分類できないことを注意しておきます。</p>

            <ContentBox type="remark" title="レンズ空間とホモロジーの限界">
                <p><InlineMath math="L(p; q)" /> のホモロジー群は、<InlineMath math="q" /> によらず、<InlineMath math="\mathbb{Z}, \mathbb{Z}/p, 0, \mathbb{Z}" /> です。しかし、<InlineMath math="L(5; 1)" /> と <InlineMath math="L(5; 2)" /> は、ホモトピー同値ではないことが知られています。これらの区別には、ホモロジー群より精密な不変量（リンキング形式、ホモトピー群など）が必要です。ホモロジー群が、レンズ空間を完全には分類しないという事実は、ホモロジーが、位相空間の粗い不変量であることを示す、よい例です。</p>
            </ContentBox>

            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="\mathbb{R}P^n" /> のホモロジー群は、奇数次に <InlineMath math="\mathbb{Z}/2" />、偶数次に 0 で、<InlineMath math="n" /> が奇数のとき、<InlineMath math="H_n = \mathbb{Z}" /> である（Theorem 5.4-1）。</li>
                    <li>偶数次元の胞体だけの複体では、<InlineMath math="H_k = C_k^{CW}" /> で、<InlineMath math="\mathbb{C}P^n" /> がその例である（Proposition 5.4-1）。</li>
                    <li>閉曲面のホモロジー群は、語の指数和から決まる（Proposition 5.4-2）。</li>
                    <li>レンズ空間 <InlineMath math="L(p; q)" /> は、<InlineMath math="H_1 = \mathbb{Z}/p" /> をもつ（Proposition 5.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
