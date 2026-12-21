import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_5_1 } from '../figures/Figures';

export default function BerlekampMasseyAlgorithm() {
    const th = 'border border-slate-300 dark:border-slate-600 px-4 py-1';
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">§5.4 のピーターソンの方法は、誤りの個数が増えると、連立方程式を解く計算が重くなります。これを効率よく行うのが、バーレカンプ＝マッシー（Berlekamp–Massey）のアルゴリズムです。このアルゴリズムは、シンドローム <InlineMath math="S_1, S_2, \ldots" /> を 1 つずつ読み込みながら、それまでの列を生成できる、最も短い線形帰還シフトレジスタを更新していきます。</p>

            <p className="leading-relaxed">この節では、まず、列を生成する線形帰還シフトレジスタ（LFSR）を定義し、誤り位置多項式が最短の LFSR であることを示します。次に、アルゴリズムを定め、その正しさを、マッシーの補題を使って証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">線形帰還シフトレジスタ</h2>

            <p className="leading-relaxed">線形帰還シフトレジスタは、直前の <InlineMath math="L" /> 個の値の線形結合で、次の値を決めていく回路です。§4.4 のシフトレジスタ回路と同じ構造で、符号化ではなく、列の生成に使います。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (線形帰還シフトレジスタ)">
                <p>体 <InlineMath math="K" /> の元の列 <InlineMath math="S_1, S_2, \ldots" /> と、<InlineMath math="C(x) = 1 + c_1 x + \cdots + c_L x^L" /> に対し、次の関係が成り立つとき、組 <InlineMath math="(C(x), L)" /> を、この列を生成する<b>長さ <InlineMath math="L" /> の線形帰還シフトレジスタ</b>（LFSR）という。</p>
                <BlockMath math="S_l + c_1 S_{l-1} + \cdots + c_L S_{l-L} = 0 \qquad (l > L)" />
                <p><InlineMath math="c_L = 0" /> でもよい。有限列 <InlineMath math="S_1, \ldots, S_N" /> を生成するとは、この関係が <InlineMath math="L < l \le N" /> で成り立つことをいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (周期 3 の 2 元列)">
                <p><InlineMath math="\mathbb{F}_2" /> の列 <InlineMath math="1, 1, 0, 1, 1, 0, \ldots" /> は、<InlineMath math="C = 1 + x + x^2" />、<InlineMath math="L = 2" /> の LFSR で生成される。実際、<InlineMath math="S_l = S_{l-1} + S_{l-2}" /> で、<InlineMath math="S_3 = 1 + 1 = 0" />、<InlineMath math="S_4 = 0 + 1 = 1" />、<InlineMath math="S_5 = 1 + 0 = 1" />、<InlineMath math="S_6 = 1 + 1 = 0" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.5-1" caption={<>2 つのレジスタをもつ LFSR。<InlineMath math="S_l = S_{l-1} + S_{l-2}" /> に従って、列 <InlineMath math="1, 1, 0, 1, 1, 0, \ldots" /> を出力する（Example 5.5-1）。</>}>
                <Fig5_5_1 />
            </Figure>

            <p className="leading-relaxed">誤りが <InlineMath math="v \le t" /> 個のとき、シンドローム <InlineMath math="S_1, \ldots, S_{2t}" /> を生成する LFSR のうち、最短のものは、誤り位置多項式にほかなりません。したがって、復号は、最短の LFSR を求める問題になります。</p>

            <ContentBox type="proposition" title="Proposition 5.5-1 (最短の LFSR は誤り位置多項式)">
                <p><InlineMath math="v \le t" /> 個の誤りがあるとき、シンドローム <InlineMath math="S_1, \ldots, S_{2t}" /> を生成する LFSR のうち、長さが最小のものは、誤り位置多項式 <InlineMath math="(\sigma(x), v)" /> ただ 1 つで、その長さは <InlineMath math="v" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 5.4-1 により、<InlineMath math="(\sigma, v)" /> は <InlineMath math="S_1, \ldots, S_{2t}" /> を生成する長さ <InlineMath math="v" /> の LFSR である。</p>
                <p className="mt-2">長さ <InlineMath math="L' < v" /> の LFSR <InlineMath math="(C', L')" /> があるとする。<InlineMath math="u = (c'_{L'}, \ldots, c'_1, 1, 0, \ldots, 0)" />（長さ <InlineMath math="v" />）とおくと、<InlineMath math="u M_v" /> の第 <InlineMath math="j" /> 成分は <InlineMath math="\displaystyle \sum_{s=0}^{L'} c'_s S_{L'+j-s}" /> で、<InlineMath math="L' < L' + j \le 2v - 1 \le 2t" /> なので 0 である。<InlineMath math="u \ne 0" /> なので、<InlineMath math="M_v" /> が特異となり、Theorem 5.4-3 に反する。よって、長さ <InlineMath math="v" /> 未満の LFSR はない。</p>
                <p className="mt-2">長さ <InlineMath math="v" /> の LFSR <InlineMath math="(C', v)" /> があるとき、<InlineMath math="d_i = c'_i - \sigma_i" />（<InlineMath math="d_0 = 0" />）とおくと、<InlineMath math="l = v+1, \ldots, 2v" /> で <InlineMath math="\displaystyle \sum_{i=1}^{v} d_i S_{l-i} = 0" /> である。この <InlineMath math="v" /> 本の連立方程式の係数行列は、<InlineMath math="M_v" /> の行と列の並びを逆にしたものなので、正則である（Theorem 5.4-3）。したがって <InlineMath math="d_i = 0" /> で、<InlineMath math="C' = \sigma" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 5.5-2 (F_16 での最短の LFSR)">
                <p>Example 5.4-1 のシンドローム <InlineMath math="S = (\alpha^{12}, \alpha^9, \alpha^7, \alpha^3)" /> に対し、Example 5.4-3 で見たとおり、<InlineMath math="1 + \alpha^{12} x + \alpha^{13} x^2" /> は長さ 2 の LFSR である。</p>
                <p className="mt-2">長さ 1 の LFSR は存在しない。長さ 1 なら、比 <InlineMath math="S_{l}/S_{l-1}" /> が一定のはずだが、<InlineMath math="S_2/S_1 = \alpha^{-3} = \alpha^{12}" /> と <InlineMath math="S_3/S_2 = \alpha^{-2} = \alpha^{13}" /> は異なる。したがって、最短の LFSR の長さは 2 で、誤りは 2 個である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">バーレカンプ＝マッシーのアルゴリズム</h2>

            <p className="leading-relaxed">アルゴリズムは、列を 1 つずつ読み進めながら、現在の LFSR <InlineMath math="(C, L)" /> が次の値を正しく予測できるかを調べます。予測が外れた量を<b>不一致量</b>といい、外れたときに、以前の LFSR を使って <InlineMath math="C" /> を直します。</p>

            <ContentBox type="definition" title="Definition 5.5-2 (バーレカンプ＝マッシーのアルゴリズム)">
                <p>列 <InlineMath math="S_1, \ldots, S_N" /> に対し、<InlineMath math="C = 1,\ B = 1,\ L = 0,\ m = 1,\ b = 1" /> から始め、<InlineMath math="n = 1, \ldots, N" /> について、次を行う。</p>
                <p>(1) 不一致量 <InlineMath math="\Delta_n = S_n + c_1 S_{n-1} + \cdots + c_L S_{n-L}" /> を計算する。</p>
                <p>(2) <InlineMath math="\Delta_n = 0" /> なら、<InlineMath math="m \leftarrow m + 1" /> とする。</p>
                <p>(3) <InlineMath math="\Delta_n \ne 0" /> で <InlineMath math="2L \le n - 1" /> なら、<InlineMath math="T = C" /> として、次の更新を行う。</p>
                <BlockMath math="C \leftarrow C - \Delta_n b^{-1} x^m B,\quad L \leftarrow n - L,\quad B \leftarrow T,\quad b \leftarrow \Delta_n,\quad m \leftarrow 1" />
                <p>(4) <InlineMath math="\Delta_n \ne 0" /> で <InlineMath math="2L > n - 1" /> なら、<InlineMath math="C \leftarrow C - \Delta_n b^{-1} x^m B" /> として、<InlineMath math="m \leftarrow m + 1" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-3 (2 元の列に対する適用)">
                <p><InlineMath math="\mathbb{F}_2" /> の列 <InlineMath math="S = (1, 1, 0, 1)" /> に適用する。標数 2 なので <InlineMath math="b^{-1} = 1" /> で、更新は <InlineMath math="C \leftarrow C + x^m B" /> である。</p>
                <div className="overflow-x-auto my-2">
                    <table className="min-w-full border-collapse text-center">
                        <thead>
                            <tr>
                                <th className={th}><InlineMath math="n" /></th>
                                <th className={th}><InlineMath math="\Delta_n" /></th>
                                <th className={th}>更新後の <InlineMath math="C(x)" /></th>
                                <th className={th}><InlineMath math="L" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td className={th}>1</td><td className={th}>1</td><td className={th}><InlineMath math="1 + x" /></td><td className={th}>1</td></tr>
                            <tr><td className={th}>2</td><td className={th}>0</td><td className={th}><InlineMath math="1 + x" /></td><td className={th}>1</td></tr>
                            <tr><td className={th}>3</td><td className={th}>1</td><td className={th}><InlineMath math="1 + x + x^2" /></td><td className={th}>2</td></tr>
                            <tr><td className={th}>4</td><td className={th}>0</td><td className={th}><InlineMath math="1 + x + x^2" /></td><td className={th}>2</td></tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2"><InlineMath math="n = 3" /> では、<InlineMath math="m = 2" />、<InlineMath math="B = 1" /> なので、<InlineMath math="C = (1 + x) + x^2 \cdot 1 = 1 + x + x^2" /> となり、Example 5.5-1 の LFSR が得られる。</p>
            </ContentBox>

            <p className="leading-relaxed">アルゴリズムの正しさを示すために、LFSR の長さの下界を与える補題が必要です。</p>

            <ContentBox type="lemma" title="Lemma 5.5-1 (マッシーの補題)">
                <p>長さ <InlineMath math="L" /> の LFSR が <InlineMath math="S_1, \ldots, S_{n-1}" /> を生成して、<InlineMath math="S_n" /> を生成しないとする。このとき、<InlineMath math="S_1, \ldots, S_n" /> を生成する LFSR の長さは、<InlineMath math="n - L" /> 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>最初の LFSR を <InlineMath math="(C, L)" />、<InlineMath math="S_1, \ldots, S_n" /> を生成する LFSR を <InlineMath math="(C', L')" /> とし、<InlineMath math="L' < n - L" /> と仮定して矛盾を導く。<InlineMath math="(C, L)" /> は <InlineMath math="S_n" /> を生成しないので、<InlineMath math="\displaystyle S_n \ne -\sum_{i=1}^{L} c_i S_{n-i}" /> である。</p>
                <p className="mt-2"><InlineMath math="n - i > n - L > L'" />（<InlineMath math="1 \le i \le L" />）なので、<InlineMath math="(C', L')" /> の関係式から <InlineMath math="\displaystyle S_{n-i} = -\sum_{k=1}^{L'} c'_k S_{n-i-k}" /> である。これを代入すると、次の式が得られる。</p>
                <BlockMath math="-\sum_{i=1}^{L} c_i S_{n-i} = \sum_{i=1}^{L} \sum_{k=1}^{L'} c_i c'_k S_{n-i-k}" />
                <p>一方、<InlineMath math="L < n - k \le n - 1" />（<InlineMath math="1 \le k \le L'" />）なので、<InlineMath math="(C, L)" /> の関係式から <InlineMath math="\displaystyle S_{n-k} = -\sum_{i=1}^{L} c_i S_{n-k-i}" /> である。したがって、<InlineMath math="(C', L')" /> が <InlineMath math="S_n" /> を生成することから、</p>
                <BlockMath math="S_n = -\sum_{k=1}^{L'} c'_k S_{n-k} = \sum_{k=1}^{L'} \sum_{i=1}^{L} c'_k c_i S_{n-k-i}" />
                <p>となり、2 つの式の右辺は等しい。よって <InlineMath math="\displaystyle S_n = -\sum_i c_i S_{n-i}" /> となり、仮定に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題を使って、アルゴリズムの正しさを示します。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (アルゴリズムの正しさ)">
                <p>バーレカンプ＝マッシーのアルゴリズムの各ステップ <InlineMath math="n" /> の後で、<InlineMath math="(C, L)" /> は、<InlineMath math="S_1, \ldots, S_n" /> を生成する最短の LFSR である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次の 2 点を、<InlineMath math="n" /> についての帰納法で示す。<InlineMath math="(C, L)" /> は <InlineMath math="S_1, \ldots, S_{n}" /> を生成する。また、<InlineMath math="B" /> は、最後に長さが変わったステップ <InlineMath math="n_0" /> の直前の LFSR（長さ <InlineMath math="L_B" />）で、<InlineMath math="m = n - n_0" />、<InlineMath math="L = n_0 - L_B" /> が成り立つ。したがって <InlineMath math="m + L_B = n - L" /> である。</p>
                <p className="mt-2"><InlineMath math="\Delta_n = 0" /> のときは、<InlineMath math="(C, L)" /> がそのまま <InlineMath math="S_n" /> も生成する。<InlineMath math="\Delta_n \ne 0" /> のとき、<InlineMath math="C' = C - \Delta_n b^{-1} x^m B" /> とおく。<InlineMath math="x^m B" /> は <InlineMath math="B" /> を <InlineMath math="m" /> 個ずらしたもので、長さ <InlineMath math="m + L_B = n - L" /> の LFSR とみなすと、そのステップ <InlineMath math="l" /> での不一致量は、<InlineMath math="l < n" /> では 0 で、<InlineMath math="l = n" /> では、<InlineMath math="B" /> のステップ <InlineMath math="n_0" /> の不一致量 <InlineMath math="b" /> に等しい。したがって、<InlineMath math="C'" /> の <InlineMath math="l = n" /> での不一致量は <InlineMath math="\Delta_n - \Delta_n b^{-1} b = 0" /> で、<InlineMath math="l < n" /> では変わらない。よって <InlineMath math="C'" /> は <InlineMath math="S_1, \ldots, S_n" /> を生成し、長さは <InlineMath math="\max(L, n - L)" /> である。</p>
                <p className="mt-2">最短性は、Lemma 5.5-1 から出る。<InlineMath math="\Delta_n \ne 0" /> のとき、長さ <InlineMath math="L" /> の LFSR は <InlineMath math="S_n" /> を生成しないので、<InlineMath math="S_1, \ldots, S_n" /> を生成する LFSR の長さは <InlineMath math="n - L" /> 以上である。また、<InlineMath math="S_1, \ldots, S_{n-1}" /> を生成する LFSR の最短の長さ <InlineMath math="L" /> 以上でもあるので、最短の長さは <InlineMath math="\max(L, n - L)" /> である。これは、アルゴリズムが与える長さに等しい。<InlineMath math="\Delta_n = 0" /> のときは、長さは変わらず、最短性も保たれる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">最後に、Example 5.4-1 のシンドロームにアルゴリズムを適用して、誤り位置多項式が得られることを確かめます。</p>

            <ContentBox type="example" title="Example 5.5-4 (F_16 のシンドロームへの適用)">
                <p><InlineMath math="S = (\alpha^{12}, \alpha^9, \alpha^7, \alpha^3)" /> に適用すると、次のとおりである。</p>
                <div className="overflow-x-auto my-2">
                    <table className="min-w-full border-collapse text-center">
                        <thead>
                            <tr>
                                <th className={th}><InlineMath math="n" /></th>
                                <th className={th}><InlineMath math="\Delta_n" /></th>
                                <th className={th}>更新後の <InlineMath math="C(x)" /></th>
                                <th className={th}><InlineMath math="L" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td className={th}>1</td><td className={th}><InlineMath math="\alpha^{12}" /></td><td className={th}><InlineMath math="1 + \alpha^{12} x" /></td><td className={th}>1</td></tr>
                            <tr><td className={th}>2</td><td className={th}>0</td><td className={th}><InlineMath math="1 + \alpha^{12} x" /></td><td className={th}>1</td></tr>
                            <tr><td className={th}>3</td><td className={th}><InlineMath math="\alpha^{10}" /></td><td className={th}><InlineMath math="1 + \alpha^{12} x + \alpha^{13} x^2" /></td><td className={th}>2</td></tr>
                            <tr><td className={th}>4</td><td className={th}>0</td><td className={th}><InlineMath math="1 + \alpha^{12} x + \alpha^{13} x^2" /></td><td className={th}>2</td></tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2"><InlineMath math="n = 3" /> では、<InlineMath math="\Delta_3 = S_3 + \alpha^{12} S_2 = \alpha^7 + \alpha^{21} = \alpha^7 + \alpha^6 = \alpha^{10}" /> で、<InlineMath math="m = 2" />、<InlineMath math="b = \alpha^{12}" /> なので、<InlineMath math="C = (1 + \alpha^{12} x) + \alpha^{10} \alpha^{-12} x^2 = 1 + \alpha^{12} x + \alpha^{13} x^2" /> となる。これは、Example 5.4-2 の誤り位置多項式 <InlineMath math="\sigma" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="計算量とリード＝ソロモン符号への適用">
                <p>バーレカンプ＝マッシーのアルゴリズムは、各ステップで <InlineMath math="O(L)" /> 回の演算を行い、全体で <InlineMath math="O(t^2)" /> 回の演算で、誤り位置多項式を求めます。ピーターソンの方法が <InlineMath math="O(t^3)" /> のため、大きな <InlineMath math="t" /> では、この差が決定的です。</p>
                <p>アルゴリズムは、BCH 符号に限らず、シンドロームが Proposition 5.4-1 の形で書けるすべての符号に使えます。第 6 章のリード＝ソロモン符号の復号でも、そのまま使えます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、誤り位置多項式を、最短の LFSR として、バーレカンプ＝マッシーのアルゴリズムで求める方法を示しました。次の節では、得られた誤り位置多項式の根から、誤りの位置と値を決めます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>誤り位置多項式は、シンドロームを生成する最短の LFSR で、一意に決まる（Proposition 5.5-1）。</li>
                    <li>バーレカンプ＝マッシーのアルゴリズムは、不一致量 <InlineMath math="\Delta_n" /> で <InlineMath math="C" /> と <InlineMath math="L" /> を更新する（Definition 5.5-2）。</li>
                    <li>各ステップで最短の LFSR が得られ、その正しさはマッシーの補題による（Lemma 5.5-1、Theorem 5.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
