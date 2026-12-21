import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig3_4_1 } from '../figures/Figures';

export default function BirthdayAttack() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">前の節で、ハッシュ関数の安全性として、衝突困難性を導入しました。出力が <InlineMath math="n" /> ビットなら、取りうる値は <InlineMath math="N = 2^n" /> 個です。素朴に考えると、特定の値と衝突する入力を探すには、平均して <InlineMath math="N" /> 回ほどの計算が必要です。ところが、「誰とでもよいから、どれか 2 つが衝突する」ことを狙うなら、はるかに少ない回数で足ります。これが、誕生日のパラドックスにもとづく、誕生日攻撃です。</p>

            <p className="leading-relaxed">この節では、衝突の確率を、上と下から評価し、衝突が見つかる試行回数がおよそ <InlineMath math="\sqrt{N}" /> であることを示します。この評価から、ハッシュ関数の出力長を、安全性の要求の 2 倍にとるべき理由が導かれます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">衝突の確率の評価</h2>

            <p className="leading-relaxed"><InlineMath math="N" /> 個の値から、独立に一様に <InlineMath math="q" /> 個を選んだとき、そのなかに同じ値が 2 つ以上含まれる確率を、評価します。</p>

            <ContentBox type="theorem" title="Theorem 3.4-1 (誕生日の評価)">
                <p><InlineMath math="N" /> 個の値から、独立に一様に <InlineMath math="q" /> 個（<InlineMath math="q \le N" />）を選ぶとき、同じ値が 2 つ以上現れる確率 <InlineMath math="P" /> は、</p>
                <BlockMath math="1 - e^{-q(q-1)/(2N)} \le P \le \frac{q(q-1)}{2N}" />
                <p>を満たす。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>衝突が起きない確率は、<InlineMath math="i" /> 番目の値が、それまでの <InlineMath math="i - 1" /> 個と異なる確率 <InlineMath math="1 - (i-1)/N" /> の積である。よって、</p>
                <BlockMath math="1 - P = \prod_{i=1}^{q} \left(1 - \frac{i-1}{N}\right)" />
                <p>が成り立つ。</p>
                <p className="mt-2">下からの評価：すべての実数 <InlineMath math="x" /> について <InlineMath math="1 - x \le e^{-x}" /> なので、</p>
                <BlockMath math="1 - P \le \prod_{i=1}^{q} e^{-(i-1)/N} = e^{-q(q-1)/(2N)}" />
                <p>である（指数の和は <InlineMath math="\displaystyle \sum_{i=1}^{q}(i-1) = q(q-1)/2" />）。したがって、<InlineMath math="P \ge 1 - e^{-q(q-1)/(2N)}" /> となる。</p>
                <p className="mt-2">上からの評価：<InlineMath math="q" /> 個の値のうち、特定の 2 つが等しい確率は <InlineMath math="1/N" /> で、組の数は <InlineMath math="\binom{q}{2} = q(q-1)/2" /> である。和集合の確率は、各事象の確率の和以下なので、<InlineMath math="P \le q(q-1)/(2N)" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">1 年が 365 日の場合の、クラスの人数と、誕生日の一致する確率の関係として知られる例で、この評価を確かめます。</p>

            <ContentBox type="example" title="Example 3.4-1 (23 人で誕生日が一致する確率)">
                <p><InlineMath math="N = 365" />、<InlineMath math="q = 23" /> とする。<InlineMath math="q(q-1)/(2N) = 253/365 \approx 0.6932" /> である。</p>
                <p className="mt-2">厳密な確率は <InlineMath math="\displaystyle P = 1 - \prod_{i=1}^{23}(1 - (i-1)/365) \approx 0.5073" />、Theorem 3.4-1 の下からの評価は <InlineMath math="1 - e^{-0.6932} \approx 0.5000" />、上からの評価は <InlineMath math="0.6932" /> である。たった 23 人で、誕生日が一致する組がある確率が、半分を超える。</p>
            </ContentBox>

            <Figure label="Figure 3.4-1" caption={<>Example 3.4-1 の設定（<InlineMath math="N = 365" />）での、人数 <InlineMath math="q" /> と衝突確率。実線は厳密な確率 <InlineMath math="P" />、点線は Theorem 3.4-1 の下からの評価と上からの評価。<InlineMath math="q = 23" /> で <InlineMath math="P \approx 0.507" /> となる。</>}>
                <Fig3_4_1 />
            </Figure>

            <p className="leading-relaxed">上からの評価は、<InlineMath math="q" /> が大きくなると 1 を超えて意味を失いますが、下からの評価と合わせると、衝突確率が <InlineMath math="1/2" /> に達する <InlineMath math="q" /> の大きさが、<InlineMath math="\sqrt{N}" /> の定数倍であることが分かります。次の系は、そのための十分条件を、使いやすい形にしたものです。</p>

            <ContentBox type="corollary" title="Corollary 3.4-1 (衝突確率が 1/2 を超える試行回数)">
                <p><InlineMath math="q \ge 1.18\sqrt{N} + 1" /> ならば、Theorem 3.4-1 の確率 <InlineMath math="P" /> は <InlineMath math="1/2" /> 以上である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="1 - e^{-q(q-1)/(2N)} \ge 1/2" /> は、<InlineMath math="q(q-1) \ge 2N \ln 2 \approx 1.3863\,N" /> と同値である。<InlineMath math="q \ge 1.18\sqrt{N} + 1" /> のとき、</p>
                <BlockMath math="q(q-1) \ge (1.18\sqrt{N} + 1) \cdot 1.18\sqrt{N} = 1.3924\,N + 1.18\sqrt{N}" />
                <p>で、右辺は <InlineMath math="1.3863\,N" /> より大きい。したがって、Theorem 3.4-1 の下からの評価から、<InlineMath math="P \ge 1/2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 3.4-2 (32 ビットの出力)">
                <p>出力が 32 ビットのハッシュ関数では、<InlineMath math="N = 2^{32}" />、<InlineMath math="\sqrt{N} = 2^{16} = 65536" /> である。Corollary 3.4-1 から、<InlineMath math="q \ge 1.18 \cdot 65536 + 1 \approx 77333" /> 個の入力を試せば、少なくとも確率 <InlineMath math="1/2" /> で衝突が見つかる。<InlineMath math="2^{32} \approx 43" /> 億通りの出力のうち、わずか 8 万個ほどを調べれば足りる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">誕生日攻撃とハッシュ関数の出力長</h2>

            <p className="leading-relaxed">これを、ハッシュ関数に適用します。ランダムな入力に対するハッシュ値が、一様に分布するものとみなします。誕生日攻撃は、入力を次々に選び、ハッシュ値を表に記録していき、同じ値が現れたところで止めるものです。</p>

            <ContentBox type="proposition" title="Proposition 3.4-1 (誕生日攻撃)">
                <p>出力が <InlineMath math="n" /> ビットのハッシュ関数 <InlineMath math="H" /> に対して、ハッシュ値が一様に分布すると仮定する。このとき、<InlineMath math="O(2^{n/2})" /> 回のハッシュ計算と、<InlineMath math="O(2^{n/2})" /> 個の記憶領域で、確率 <InlineMath math="1/2" /> 以上で衝突が見つかる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="q = \lceil 1.18 \cdot 2^{n/2} \rceil + 1" /> 個の、互いに異なる入力 <InlineMath math="x_1, \ldots, x_q" /> を選び、<InlineMath math="H(x_i)" /> を順に計算して、表に記録する。新しい値が、すでに表にある値と一致したとき、その 2 つの入力が衝突である。</p>
                <p className="mt-2"><InlineMath math="N = 2^n" /> として、Corollary 3.4-1 により、<InlineMath math="q" /> 個のハッシュ値のなかに、同じ値がある確率は <InlineMath math="1/2" /> 以上である。計算回数は <InlineMath math="q = O(2^{n/2})" />、表の大きさも <InlineMath math="O(2^{n/2})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果は、出力長の選び方に直結します。衝突困難性として「<InlineMath math="2^{s}" /> 回の計算でも破れない」強さを求めるなら、出力を <InlineMath math="2s" /> ビット以上にしなければなりません。</p>

            <ContentBox type="example" title="Example 3.4-3 (出力長と衝突耐性の強さ)">
                <p>誕生日攻撃により、<InlineMath math="n" /> ビットの出力のハッシュ関数は、高々 <InlineMath math="2^{n/2}" /> 回程度の計算で衝突が見つかる。したがって、衝突困難性としての安全性は、次の表のとおりになる。</p>
                <table className="table-auto border-collapse text-sm my-4">
                    <thead>
                        <tr>
                            <th className="border px-3 py-1">ハッシュ関数</th>
                            <th className="border px-3 py-1">出力長</th>
                            <th className="border px-3 py-1">衝突を見つける計算量の目安</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="border px-3 py-1">MD5</td>
                            <td className="border px-3 py-1">128 ビット</td>
                            <td className="border px-3 py-1"><InlineMath math="2^{64}" /></td>
                        </tr>
                        <tr>
                            <td className="border px-3 py-1">SHA-1</td>
                            <td className="border px-3 py-1">160 ビット</td>
                            <td className="border px-3 py-1"><InlineMath math="2^{80}" /></td>
                        </tr>
                        <tr>
                            <td className="border px-3 py-1">SHA-256</td>
                            <td className="border px-3 py-1">256 ビット</td>
                            <td className="border px-3 py-1"><InlineMath math="2^{128}" /></td>
                        </tr>
                    </tbody>
                </table>
                <p>128 ビットの安全性を得るには、256 ビットの出力が要る。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="メモリを使わない衝突探索と、実際の解読">
                <p>Proposition 3.4-1 の方法は、<InlineMath math="2^{n/2}" /> 個の値を記憶する必要があり、<InlineMath math="n" /> が大きいと、計算時間より記憶領域が先に足りなくなります。この問題は、ポラードのロー法（Pollard's rho）のような、サイクル検出にもとづく方法で回避できます。メモリをほとんど使わず、同じ <InlineMath math="O(2^{n/2})" /> の計算量で、衝突が見つかります。</p>
                <p className="mt-2">実際に、MD5 と SHA-1 は、誕生日攻撃よりもはるかに効率のよい、構造を利用した解読法が見つかり、衝突が現実に作られました。衝突困難性は、出力長だけで決まるのではなく、設計そのものの強さにも依存します。誕生日攻撃は、あくまで、出力長が与える安全性の上限です。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、誕生日の評価を導き、衝突を見つけるのに必要な計算量が <InlineMath math="O(2^{n/2})" /> であることを示しました。次の節では、実際のハッシュ関数が、任意長の入力を、固定長の部品から作る構成（マークル・ダンガード構成とスポンジ構成）を調べます。</p>

            <ContentBox type="note" title="§3.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="N" /> 個の値から <InlineMath math="q" /> 個を選んだときの衝突確率 <InlineMath math="P" /> は、<InlineMath math="1 - e^{-q(q-1)/(2N)} \le P \le q(q-1)/(2N)" /> を満たす（Theorem 3.4-1）。</li>
                    <li><InlineMath math="q \ge 1.18\sqrt{N} + 1" /> ならば、衝突確率は <InlineMath math="1/2" /> 以上になる（Corollary 3.4-1）。</li>
                    <li>出力が <InlineMath math="n" /> ビットのハッシュ関数は、<InlineMath math="O(2^{n/2})" /> の計算で衝突が見つかる（Proposition 3.4-1）。</li>
                    <li>衝突困難性として <InlineMath math="s" /> ビットの強さを得るには、出力を <InlineMath math="2s" /> ビット以上にする必要がある。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
