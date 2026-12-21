import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ChienSearchAndForneyFormula() {
    const th = 'border border-slate-300 dark:border-slate-600 px-4 py-1';
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">誤り位置多項式 <InlineMath math="\sigma(x)" /> が求まったら、次の仕事は 2 つです。1 つは、<InlineMath math="\sigma" /> の根を見つけて、どの位置に誤りがあるかを決めることです。もう 1 つは、2 元でない符号では、その位置の誤り値を決めることです。</p>

            <p className="leading-relaxed">この節では、根の探索を、符号長の個数の代入で行うチエン探索を述べます。次に、誤り評価多項式を定義し、誤り値を直接与えるフォーニーの公式を証明します。最後に、シンドロームの計算から、誤りの訂正までの復号の流れを、1 本の手順にまとめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">チエン探索</h2>

            <p className="leading-relaxed">誤り位置多項式の根は、有限体の中にあるので、体の元を順に代入して調べれば、必ず見つかります。位置 <InlineMath math="i" /> に誤りがあるかどうかは、<InlineMath math="\alpha^{-i}" /> を代入して調べます。</p>

            <ContentBox type="proposition" title="Proposition 5.6-1 (チエン探索)">
                <p>位置 <InlineMath math="i" /> に誤りがあることは、<InlineMath math="\sigma(\alpha^{-i}) = 0" /> と同値である。また、<InlineMath math="\sigma" /> の次数 <InlineMath math="v" /> に等しい個数の根が <InlineMath math="\alpha^{-i}" />（<InlineMath math="0 \le i \le n - 1" />）の中に見つからなければ、<InlineMath math="t" /> 個以下の誤りでは説明できず、復号は失敗である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \sigma(x) = \prod_j (1 - X_j x)" /> の根は、<InlineMath math="X_j^{-1}" /> だけである。<InlineMath math="X_j = \alpha^{i_j}" /> なので、<InlineMath math="\alpha^{-i}" /> が根であることは、<InlineMath math="i = i_j" /> となる <InlineMath math="j" /> があることと同値である。</p>
                <p className="mt-2"><InlineMath math="v" /> 次の多項式の根の個数は高々 <InlineMath math="v" /> 個なので、<InlineMath math="v" /> 個未満しか見つからなければ、<InlineMath math="\sigma" /> は、実際の誤り位置多項式ではない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">探索を効率よくするため、<InlineMath math="\sigma(\alpha^{-i})" /> の各項 <InlineMath math="\sigma_j \alpha^{-ij}" /> を、<InlineMath math="i" /> が 1 増えるごとに <InlineMath math="\alpha^{-j}" /> 倍して更新します。べき乗を毎回計算せず、レジスタの更新だけで済みます。</p>

            <ContentBox type="example" title="Example 5.6-1 (F_16 でのチエン探索)">
                <p>Example 5.4-2 の <InlineMath math="\sigma(x) = 1 + \alpha^{12} x + \alpha^{13} x^2" /> に対し、<InlineMath math="\sigma(\alpha^{-i}) = 1 + \alpha^{12 - i} + \alpha^{13 - 2i}" /> を <InlineMath math="i = 0, \ldots, 14" /> で調べる。第 2 項は <InlineMath math="\alpha^{-1}" /> 倍、第 3 項は <InlineMath math="\alpha^{-2}" /> 倍して更新する。</p>
                <div className="overflow-x-auto my-2">
                    <table className="min-w-full border-collapse text-center">
                        <thead>
                            <tr>
                                <th className={th}><InlineMath math="i" /></th>
                                <th className={th}>第 2 項</th>
                                <th className={th}>第 3 項</th>
                                <th className={th}><InlineMath math="\sigma(\alpha^{-i})" /></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td className={th}>0</td><td className={th}><InlineMath math="\alpha^{12}" /></td><td className={th}><InlineMath math="\alpha^{13}" /></td><td className={th}><InlineMath math="\alpha^4" /></td></tr>
                            <tr><td className={th}>1</td><td className={th}><InlineMath math="\alpha^{11}" /></td><td className={th}><InlineMath math="\alpha^{11}" /></td><td className={th}><InlineMath math="1" /></td></tr>
                            <tr><td className={th}>2</td><td className={th}><InlineMath math="\alpha^{10}" /></td><td className={th}><InlineMath math="\alpha^{9}" /></td><td className={th}><InlineMath math="\alpha^6" /></td></tr>
                            <tr><td className={th}>3</td><td className={th}><InlineMath math="\alpha^{9}" /></td><td className={th}><InlineMath math="\alpha^{7}" /></td><td className={th}><b>0</b></td></tr>
                            <tr><td className={th}>4</td><td className={th}><InlineMath math="\alpha^{8}" /></td><td className={th}><InlineMath math="\alpha^{5}" /></td><td className={th}><InlineMath math="\alpha" /></td></tr>
                            <tr><td className={th}>5</td><td className={th}><InlineMath math="\alpha^{7}" /></td><td className={th}><InlineMath math="\alpha^{3}" /></td><td className={th}><InlineMath math="\alpha" /></td></tr>
                            <tr><td className={th}>6</td><td className={th}><InlineMath math="\alpha^{6}" /></td><td className={th}><InlineMath math="\alpha^{1}" /></td><td className={th}><InlineMath math="\alpha^{12}" /></td></tr>
                            <tr><td className={th}>7</td><td className={th}><InlineMath math="\alpha^{5}" /></td><td className={th}><InlineMath math="\alpha^{14}" /></td><td className={th}><InlineMath math="\alpha^{11}" /></td></tr>
                            <tr><td className={th}>8</td><td className={th}><InlineMath math="\alpha^{4}" /></td><td className={th}><InlineMath math="\alpha^{12}" /></td><td className={th}><InlineMath math="\alpha^{13}" /></td></tr>
                            <tr><td className={th}>9</td><td className={th}><InlineMath math="\alpha^{3}" /></td><td className={th}><InlineMath math="\alpha^{10}" /></td><td className={th}><InlineMath math="\alpha^{11}" /></td></tr>
                            <tr><td className={th}>10</td><td className={th}><InlineMath math="\alpha^{2}" /></td><td className={th}><InlineMath math="\alpha^{8}" /></td><td className={th}><b>0</b></td></tr>
                            <tr><td className={th}>11</td><td className={th}><InlineMath math="\alpha^{1}" /></td><td className={th}><InlineMath math="\alpha^{6}" /></td><td className={th}><InlineMath math="\alpha^{12}" /></td></tr>
                            <tr><td className={th}>12</td><td className={th}><InlineMath math="1" /></td><td className={th}><InlineMath math="\alpha^{4}" /></td><td className={th}><InlineMath math="\alpha^4" /></td></tr>
                            <tr><td className={th}>13</td><td className={th}><InlineMath math="\alpha^{14}" /></td><td className={th}><InlineMath math="\alpha^{2}" /></td><td className={th}><InlineMath math="\alpha^6" /></td></tr>
                            <tr><td className={th}>14</td><td className={th}><InlineMath math="\alpha^{13}" /></td><td className={th}><InlineMath math="1" /></td><td className={th}><InlineMath math="\alpha^{13}" /></td></tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2">値が 0 になるのは <InlineMath math="i = 3" /> と <InlineMath math="i = 10" /> の 2 か所で、<InlineMath math="\deg \sigma = 2" /> に等しい。これが誤りの位置で、Example 5.4-1 の誤りの位置に一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">誤り値の評価</h2>

            <p className="leading-relaxed">2 元の符号では、誤り値はつねに 1 なので、位置が分かれば、その位置のビットを反転するだけで訂正できます。2 元でない符号では、誤り値 <InlineMath math="Y_j" /> も求める必要があります。そのために、シンドロームと <InlineMath math="\sigma" /> から、次の多項式を作ります。</p>

            <ContentBox type="definition" title="Definition 5.6-1 (誤り評価多項式)">
                <p><InlineMath math="\displaystyle S(x) = \sum_{l=1}^{2t} S_l x^{l-1}" /> とおき、次の多項式 <InlineMath math="\Omega(x)" /> を<b>誤り評価多項式</b>という。</p>
                <BlockMath math="\Omega(x) \equiv S(x)\,\sigma(x) \pmod{x^{2t}}" />
                <p>ただし、<InlineMath math="\deg \Omega < 2t" /> とする。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.6-2 (F_16 での誤り評価多項式)">
                <p>Example 5.4-1 で、<InlineMath math="S(x) = \alpha^{12} + \alpha^9 x + \alpha^7 x^2 + \alpha^3 x^3" />、<InlineMath math="\sigma = 1 + \alpha^{12} x + \alpha^{13} x^2" /> である。<InlineMath math="x^{4}" /> を法とした積の係数は、次のとおりである。</p>
                <BlockMath math="\begin{aligned} x^0:\ & \alpha^{12}, \\ x^1:\ & \alpha^9 + \alpha^{12}\alpha^{12} = \alpha^9 + \alpha^9 = 0, \\ x^2:\ & \alpha^7 + \alpha^{12}\alpha^9 + \alpha^{13}\alpha^{12} = \alpha^7 + \alpha^6 + \alpha^{10} = 0, \\ x^3:\ & \alpha^3 + \alpha^{12}\alpha^7 + \alpha^{13}\alpha^9 = \alpha^3 + \alpha^4 + \alpha^7 = 0 \end{aligned}" />
                <p>よって <InlineMath math="\Omega(x) = \alpha^{12}" /> で、定数である。<InlineMath math="x^2, x^3" /> の係数が 0 になるのは、Theorem 5.4-1 の漸化式による。</p>
            </ContentBox>

            <p className="leading-relaxed">誤り値は、この <InlineMath math="\Omega" /> と、<InlineMath math="\sigma" /> の導関数の、誤り位置での値の比として、直接求まります。</p>

            <ContentBox type="theorem" title="Theorem 5.6-1 (フォーニーの公式)">
                <p>各 <InlineMath math="j" /> に対し、誤り値は次の式で与えられる。</p>
                <BlockMath math="Y_j = -\frac{\Omega(X_j^{-1})}{\sigma'(X_j^{-1})}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 5.4-1 により、<InlineMath math="\displaystyle S(x) = \sum_{l=1}^{2t} \sum_j Y_j X_j^{\,l} x^{l-1} = \sum_j Y_j X_j \dfrac{1 - (X_j x)^{2t}}{1 - X_j x}" /> である。これに <InlineMath math="\displaystyle \sigma(x) = \prod_k (1 - X_k x)" /> をかけると、第 <InlineMath math="j" /> 項は <InlineMath math="\displaystyle Y_j X_j \prod_{k \ne j}(1 - X_k x)\,(1 - (X_j x)^{2t})" /> となる。<InlineMath math="x^{2t}" /> を法とすると、<InlineMath math="(X_j x)^{2t}" /> の項は消え、次の式が得られる。</p>
                <BlockMath math="\Omega(x) = \sum_{j=1}^{v} Y_j X_j \prod_{k \ne j} (1 - X_k x)" />
                <p>右辺の次数は <InlineMath math="v - 1 < 2t" /> なので、これが <InlineMath math="\Omega" /> そのものである。</p>
                <p className="mt-2"><InlineMath math="x = X_j^{-1}" /> を代入すると、<InlineMath math="j" /> 以外の項は、因数 <InlineMath math="(1 - X_j X_j^{-1}) = 0" /> を含んで消えるので、<InlineMath math="\displaystyle \Omega(X_j^{-1}) = Y_j X_j \prod_{k \ne j}(1 - X_k X_j^{-1})" /> である。一方、<InlineMath math="\displaystyle \sigma'(x) = -\sum_j X_j \prod_{k \ne j}(1 - X_k x)" /> で、同様に <InlineMath math="\displaystyle \sigma'(X_j^{-1}) = -X_j \prod_{k \ne j}(1 - X_k X_j^{-1})" /> である。この 2 つの比をとると、公式が得られる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">2 元の場合は、Example 5.4-1 から、<InlineMath math="\sigma'(x) = \alpha^{12}" />（定数）、<InlineMath math="\Omega = \alpha^{12}" /> なので、<InlineMath math="Y_j = \alpha^{12}/\alpha^{12} = 1" /> で、予想どおりです。次に、2 元でない場合の計算を、具体的な例で見てみましょう。</p>

            <ContentBox type="example" title="Example 5.6-3 (F_7 上の BCH 符号の 2 つの誤り値)">
                <p><InlineMath math="q = 7" />、<InlineMath math="n = 6" /> で、<InlineMath math="\alpha = 3" />（位数 6 の元）、<InlineMath math="t = 2" /> の BCH 符号（実際はリード＝ソロモン符号、次の章）を考える。根は <InlineMath math="3, 3^2, 3^3, 3^4 = 3, 2, 6, 4" /> で、生成多項式は <InlineMath math="g = (x - 3)(x - 2)(x - 6)(x - 4) = x^4 + 6x^3 + 3x^2 + 2x + 4" /> である。</p>
                <p className="mt-2">符号語 <InlineMath math="g(x)(1 + x) = 4 + 6x + 5x^2 + 2x^3 + x^5" /> に、位置 1 の誤り値 2 と、位置 4 の誤り値 5 が加わり、受信語 <InlineMath math="y = (4, 1, 5, 2, 5, 1)" /> が得られたとする。<InlineMath math="X_1 = 3,\ X_2 = 3^4 = 4" /> である。</p>
                <p className="mt-2">シンドロームは <InlineMath math="S_l = y(3^l)" /> で、<InlineMath math="(S_1, S_2, S_3, S_4) = (5, 0, 3, 0)" /> である。誤り位置多項式は <InlineMath math="\sigma = (1 - 3x)(1 - 4x) = 1 + 5x^2" />、誤り評価多項式は <InlineMath math="\Omega = (5 + 3x^2)(1 + 5x^2) \bmod x^4 = 5" /> である。</p>
                <p className="mt-2"><InlineMath math="\sigma'(x) = 10x = 3x" /> である。<InlineMath math="X_1^{-1} = 5" /> で、<InlineMath math="\sigma'(5) = 15 = 1" /> なので、<InlineMath math="Y_1 = -5/1 = 2" /> である。<InlineMath math="X_2^{-1} = 2" /> で、<InlineMath math="\sigma'(2) = 6" /> なので、<InlineMath math="Y_2 = -5/6 = -5 \cdot 6 = -30 = 5" /> である。これは、加えた誤り値 2 と 5 に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="BCH 符号の復号の全体の流れ">
                <p>ここまでの手順を、1 つの流れにまとめます。</p>
                <p>(1) 受信語 <InlineMath math="y" /> から、シンドローム <InlineMath math="S_1, \ldots, S_{2t}" /> を計算する。すべて 0 なら、誤りなしで終了する。</p>
                <p>(2) バーレカンプ＝マッシーのアルゴリズムで、誤り位置多項式 <InlineMath math="\sigma" /> を求める（§5.5）。</p>
                <p>(3) チエン探索で、<InlineMath math="\sigma" /> の根を求め、誤りの位置を決める。根の個数が <InlineMath math="\deg \sigma" /> に足りなければ、復号失敗とする。</p>
                <p>(4) 2 元でなければ、フォーニーの公式で誤り値を求め、その位置の値を引いて訂正する。</p>
                <p>全体の計算量は、バーレカンプ＝マッシーが <InlineMath math="O(t^2)" />、チエン探索が <InlineMath math="O(nt)" /> で、ブロック長が長くても実用になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この章では、BCH 符号を、拡大体の根の集合で設計し、最小距離を BCH 限界で評価し、誤りの訂正までを、効率の良いアルゴリズムで実行できることを示しました。次の章では、BCH 符号の特別な場合で、最適な性質をもつリード＝ソロモン符号を扱います。</p>

            <ContentBox type="note" title="§5.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>位置 <InlineMath math="i" /> に誤りがあることは、<InlineMath math="\sigma(\alpha^{-i}) = 0" /> と同値で、チエン探索で根を求める（Proposition 5.6-1）。</li>
                    <li>誤り評価多項式 <InlineMath math="\Omega \equiv S\sigma \pmod{x^{2t}}" /> から、誤り値が <InlineMath math="Y_j = -\Omega(X_j^{-1})/\sigma'(X_j^{-1})" /> で決まる（Theorem 5.6-1）。</li>
                    <li>復号は、シンドローム、バーレカンプ＝マッシー、チエン探索、フォーニーの 4 段階で行う。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
