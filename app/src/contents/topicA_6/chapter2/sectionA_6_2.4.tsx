import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SyndromeDecoding() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">第 1 章で、2 元対称通信路での最尤復号は、受信語に最も近い符号語を選ぶこと（最近傍復号）だとわかりました。しかし、符号語が <InlineMath math="q^k" /> 個あると、受信語との距離を、すべての符号語について計算するのは大変です。線形符号では、検査行列を使うと、この探索を、ずっと小さな表の参照に置き換えられます。</p>

            <p className="leading-relaxed">この節では、受信語に検査行列をかけたシンドロームを定め、シンドロームが、送った符号語によらず、通信路が加えた誤りだけで決まることを示します。そして、シンドロームが等しい語の集まり（コセット）の中で、重みが最小の語を誤りと推定する、シンドローム復号が、最近傍復号と一致することを示します。以下、符号 <InlineMath math="C" /> は <InlineMath math="[n, k, d]_q" /> 線形符号で、検査行列 <InlineMath math="H" /> をもつとします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">シンドローム</h2>

            <p className="leading-relaxed">受信語 <InlineMath math="y" /> に検査行列をかけた結果が零ならば、<InlineMath math="y" /> は符号語です。零でなければ、その値は、どのような誤りが入ったかを知る手がかりになります。この値をシンドロームとよびます（シンドロームは、医学で「症候群」を意味する言葉で、症状から原因を推定する、という意味合いです）。</p>

            <ContentBox type="definition" title="Definition 2.4-1 (シンドローム)">
                <p>語 <InlineMath math="y \in \mathbb{F}_q^n" /> の<b>シンドローム（syndrome）</b>を、次の列ベクトルで定める。</p>
                <BlockMath math="s(y) = H y^T \in \mathbb{F}_q^{n-k}" />
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 ([5, 2, 3] 符号のシンドローム)">
                <p>Example 1.2-4 の <InlineMath math="[5, 2, 3]" /> 符号 <InlineMath math="\{00000, 11100, 00111, 11011\}" /> の検査行列として、次の <InlineMath math="H" /> がとれる。</p>
                <BlockMath math="H = \begin{pmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 & 1 \\ 1 & 0 & 1 & 0 & 1 \end{pmatrix}" />
                <p><InlineMath math="11100" /> と <InlineMath math="00111" /> が <InlineMath math="H x^T = 0" /> を満たし、<InlineMath math="H" /> の階数が <InlineMath math="3 = n - k" /> なので、Definition 2.3-1 の検査行列である。</p>
                <p className="mt-2">受信語 <InlineMath math="y = 10100" /> のシンドロームは、各行との内積で、<InlineMath math="s(y) = (1, 0, 0)^T" /> である。零でないので、<InlineMath math="y" /> は符号語ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">送った符号語 <InlineMath math="c" /> に、通信路が誤り <InlineMath math="e" /> を加えて、<InlineMath math="y = c + e" /> を受け取ったとします。シンドロームは線形なので、<InlineMath math="c" /> の部分は消えて、<InlineMath math="e" /> だけが残ります。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (シンドロームの性質)">
                <p>(1) <InlineMath math="s(y) = s(y')" /> であることと、<InlineMath math="y - y' \in C" /> であることは同値である。</p>
                <p>(2) <InlineMath math="y = c + e" />（<InlineMath math="c \in C" />）のとき、<InlineMath math="s(y) = s(e)" /> である。</p>
                <p>(3) シンドロームとして現れる値は、全部で <InlineMath math="q^{n-k}" /> 通りである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) <InlineMath math="s" /> は線形写像なので、<InlineMath math="s(y) - s(y') = s(y - y')" /> であり、これが 0 であることは、<InlineMath math="y - y'" /> が <InlineMath math="Hx^T = 0" /> の解、すなわち符号語であることと同値である。</p>
                <p className="mt-2">(2) <InlineMath math="s(y) = s(c) + s(e) = 0 + s(e)" /> である。</p>
                <p className="mt-2">(3) <InlineMath math="H" /> の階数が <InlineMath math="n - k" /> なので、<InlineMath math="s : \mathbb{F}_q^n \to \mathbb{F}_q^{n-k}" /> は全射であり、値は <InlineMath math="\mathbb{F}_q^{n-k}" /> のすべてを動く。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">符号語に誤りを入れて、シンドロームが誤りだけで決まることを、確認してみましょう。</p>

            <ContentBox type="example" title="Example 2.4-2 (シンドロームは誤りだけで決まる)">
                <p>符号語 <InlineMath math="11100" /> に誤り <InlineMath math="e = 00100" /> が加わると、<InlineMath math="y = 11000" /> である。シンドロームは <InlineMath math="s(y) = (0, 0, 1)^T" /> で、これは <InlineMath math="H" /> の第 3 列に等しい。一方 <InlineMath math="s(e)" /> は、<InlineMath math="e" /> が第 3 成分だけ 1 なので、<InlineMath math="H" /> の第 3 列、すなわち <InlineMath math="(0, 0, 1)^T" /> で、確かに一致する。符号語 <InlineMath math="00111" /> に同じ誤りが加わっても、シンドロームは同じ <InlineMath math="(0, 0, 1)^T" /> になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">コセット分類による復号</h2>

            <p className="leading-relaxed">Proposition 2.4-1 (1) により、語全体 <InlineMath math="\mathbb{F}_q^n" /> は、シンドロームが等しい語ごとに、<InlineMath math="q^{n-k}" /> 個のグループに分かれます。1 つのグループは、<InlineMath math="C" /> の平行移動で、コセットとよばれます。受信語が属するコセットの、どの語が誤りなのかはわかりませんが、最も重みの小さい語が、最もありそうな誤りです。</p>

            <ContentBox type="definition" title="Definition 2.4-2 (コセットとコセットリーダー)">
                <p>語 <InlineMath math="y" /> に対し、<InlineMath math="y + C = \{ y + c : c \in C \}" /> を、<InlineMath math="C" /> の<b>コセット（coset、剰余類）</b>という。1 つのコセットは、同じシンドロームをもつ語全体である。コセットの元のうち、ハミング重みが最小のものを、そのコセットの<b>コセットリーダー（coset leader）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-3 ([5, 2, 3] 符号のシンドローム表)">
                <p>Example 2.4-1 の符号は <InlineMath math="q^{n-k} = 2^3 = 8" /> 個のコセットをもつ。各シンドロームについて、そのコセットのリーダーは、次の表のとおりである。</p>
                <div className="overflow-x-auto my-2">
                    <table className="mx-auto border-collapse text-center">
                        <thead>
                            <tr>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1">シンドローム</th>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1">コセットリーダー</th>
                                <th className="border border-slate-300 dark:border-slate-600 px-4 py-1">重み</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">000</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">00000</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">0</td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">001</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">00100</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">1</td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">010</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">00010</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">1</td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">011</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">00001</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">1</td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">100</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">01000</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">1</td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">101</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">10000</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">1</td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">110</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">01010（または 10001）</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">2</td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">111</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">01001（または 10010）</td>
                                <td className="border border-slate-300 dark:border-slate-600 px-4 py-1">2</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-2">重み 1 の 5 個の語は、すべて異なるシンドロームをもち（<InlineMath math="H" /> の 5 本の列が互いに異なる）、残りの 2 つのコセットは、重み 2 のリーダーが 2 つずつある。</p>
            </ContentBox>

            <p className="leading-relaxed">受信語のシンドロームを求め、表からコセットリーダーを引き、受信語から引いて復号する方法が、シンドローム復号です。これが最近傍復号と一致することを示します。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (シンドローム復号)">
                <p>受信語 <InlineMath math="y" /> のコセットのリーダーを <InlineMath math="e" /> として、<InlineMath math="y" /> を <InlineMath math="y - e" /> に復号する方法を、<b>シンドローム復号（syndrome decoding）</b>という。この復号結果は、<InlineMath math="y" /> に最も近い符号語の 1 つである。特に、<InlineMath math="d \ge 2t + 1" /> ならば、重み <InlineMath math="t" /> 以下の誤りが、正しく訂正される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="y - e \in C" /> であることは、<InlineMath math="e" /> が <InlineMath math="y" /> のコセットの元であることによる。符号語 <InlineMath math="c" /> に対して <InlineMath math="d(y, c) = \mathrm{wt}(y - c)" /> であり、<InlineMath math="c" /> が <InlineMath math="C" /> を動くとき <InlineMath math="y - c" /> は <InlineMath math="y" /> のコセット全体を動く。したがって <InlineMath math="d(y, c)" /> の最小値は、コセットの最小重み <InlineMath math="\mathrm{wt}(e)" /> であり、<InlineMath math="c = y - e" /> で達成される。これは最近傍復号である。</p>
                <p className="mt-2"><InlineMath math="d \ge 2t + 1" /> とし、送った符号語を <InlineMath math="c" />、誤りを <InlineMath math="e_0" />（<InlineMath math="\mathrm{wt}(e_0) \le t" />）とする。<InlineMath math="y = c + e_0" /> のコセットで、重み <InlineMath math="t" /> 以下の語が <InlineMath math="e_0" /> のほかにもう 1 つ <InlineMath math="e_1" /> あれば、<InlineMath math="e_0 - e_1 \in C" /> は、重み <InlineMath math="\le 2t < d" /> の零でない符号語となって矛盾する。よって <InlineMath math="e_0" /> がコセットのただ 1 つの最小重みの語で、リーダーは <InlineMath math="e_0" /> であり、復号結果は <InlineMath math="y - e_0 = c" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この復号を、Example 2.4-3 の表を使って、実際にやってみましょう。重み 1 の誤りと、重み 2 の誤りで、結果の質が変わります。</p>

            <ContentBox type="example" title="Example 2.4-4 (シンドローム復号の例)">
                <p>(1) 受信語 <InlineMath math="y = 10100" /> のシンドロームは <InlineMath math="100" /> で、表のリーダーは <InlineMath math="01000" /> である。<InlineMath math="y - 01000 = 11100" /> に復号する。これは、Example 1.2-4 で最近傍復号した結果と一致する。</p>
                <p className="mt-2">(2) 受信語 <InlineMath math="y = 01110" /> のシンドロームは <InlineMath math="111" /> で、リーダーは <InlineMath math="01001" /> または <InlineMath math="10010" /> である。前者を使うと <InlineMath math="01110 - 01001 = 00111" /> に、後者を使うと <InlineMath math="01110 - 10010 = 11100" /> に復号される。どちらも、<InlineMath math="y" /> から距離 2 の符号語で、<InlineMath math="y" /> に最も近い符号語は 2 つあり、どちらが送られたかは決まらない。誤りの重みが 2 以上になると、<InlineMath math="d = 3" /> の符号では、訂正が保証されない。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="シンドローム復号の計算量">
                <p>シンドローム表は <InlineMath math="q^{n-k}" /> 行あります。符号語を全部比べる方法の探索回数 <InlineMath math="q^k" /> と比べて、検査記号が少ない符号（<InlineMath math="n - k" /> が小さい符号）ほど、この方法は有利です。ただし、<InlineMath math="n - k" /> が大きい符号では、表が大きくなりすぎます。そのような符号では、第 4 章以降で見る、代数的な構造をもつ符号と、表を使わない復号法（シンドロームの計算と、多項式を解く方法）が必要になります。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、シンドロームが、誤りだけで決まることを示し、シンドローム復号が最近傍復号になることを確かめました。次の節では、この復号が特にきれいに働く符号、ハミング符号を構成します。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>シンドローム <InlineMath math="s(y) = Hy^T" /> は、誤りだけで決まる（Proposition 2.4-1）。</li>
                    <li>コセットリーダーは、コセットの最小重みの語である（Definition 2.4-2）。</li>
                    <li>シンドローム復号は最近傍復号であり、<InlineMath math="d \ge 2t + 1" /> なら重み <InlineMath math="t" /> 以下の誤りを訂正する（Theorem 2.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
