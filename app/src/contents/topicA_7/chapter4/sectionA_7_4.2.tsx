import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RsaConstruction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">この節では、最初の具体的な公開鍵暗号として、RSA 暗号を構成します。RSA 暗号は、1977 年にリベスト（Rivest）、シャミア（Shamir）、エーデルマン（Adleman）が発表した方式で、名前は 3 人の頭文字に由来します。2 つの大きな素数の積を計算するのは簡単ですが、その積から元の素数を求める（素因数分解）のは難しい、という非対称性が、安全性の源です。</p>

            <p className="leading-relaxed">用いる整数論の道具は、オイラーの定理、中国剰余定理、拡張ユークリッドの互除法です。まず、RSA 暗号の構成と、復号が正しく行えること（正確性）を証明し、次に、鍵生成と暗号化・復号の計算量を調べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">RSA 暗号の構成と正確性</h2>

            <ContentBox type="definition" title="Definition 4.2-1 (RSA 暗号)">
                <p><b>RSA 暗号</b>は、次のように構成される。</p>
                <p>(1) 鍵生成：<InlineMath math="n" /> ビット程度の異なる素数 <InlineMath math="p, q" /> をランダムに選び、<InlineMath math="N = pq" /> とする。<InlineMath math="\varphi(N) = (p-1)(q-1)" /> と互いに素な <InlineMath math="e" /> を選び、<InlineMath math="ed \equiv 1 \pmod{\varphi(N)}" /> となる <InlineMath math="d" /> を求める。公開鍵は <InlineMath math="(N, e)" />、秘密鍵は <InlineMath math="(N, d)" /> である。</p>
                <p>(2) 暗号化：平文 <InlineMath math="m \in \mathbb{Z}_N" /> に対して、</p>
                <BlockMath math="c = m^e \bmod N" />
                <p>(3) 復号：暗号文 <InlineMath math="c" /> に対して、</p>
                <BlockMath math="m = c^d \bmod N" />
            </ContentBox>

            <ContentBox type="example" title="Example 4.2-1 (小さな素数での RSA)">
                <p><InlineMath math="p = 61" />、<InlineMath math="q = 53" /> とすると、<InlineMath math="N = 3233" />、<InlineMath math="\varphi(N) = 60 \cdot 52 = 3120" /> である。<InlineMath math="e = 17" /> は、3120 と互いに素である。<InlineMath math="17 d \equiv 1 \pmod{3120}" /> を満たす <InlineMath math="d = 2753" /> が求まる（Example 4.2-4 で確かめる）。</p>
                <p className="mt-2">平文 <InlineMath math="m = 65" /> を暗号化すると、<InlineMath math="c = 65^{17} \bmod 3233 = 2790" /> である。復号は、<InlineMath math="2790^{2753} \bmod 3233 = 65" /> となり、元の平文に戻る。</p>
            </ContentBox>

            <p className="leading-relaxed">この例では、復号が元に戻りましたが、それがいつも成り立つことは、証明が要ります。鍵となるのは、オイラーの定理（あるいは、素数に対するフェルマーの小定理）です。</p>

            <ContentBox type="theorem" title="Theorem 4.2-1 (RSA 暗号の正確性)">
                <p>RSA 暗号の鍵 <InlineMath math="N = pq" />、<InlineMath math="ed \equiv 1 \pmod{\varphi(N)}" /> について、任意の <InlineMath math="m \in \mathbb{Z}_N" /> に対して</p>
                <BlockMath math="(m^e)^d \equiv m \pmod N" />
                <p>が成り立つ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="ed \equiv 1 \pmod{\varphi(N)}" /> から、ある整数 <InlineMath math="k \ge 0" /> が存在して <InlineMath math="ed = 1 + k(p-1)(q-1)" /> となる。まず、法 <InlineMath math="p" /> で <InlineMath math="m^{ed} \equiv m" /> を示す。</p>
                <p className="mt-2"><InlineMath math="p \mid m" /> のとき、両辺とも <InlineMath math="0" /> で、合同である。<InlineMath math="p \nmid m" /> のとき、フェルマーの小定理から <InlineMath math="m^{p-1} \equiv 1 \pmod p" /> なので、</p>
                <BlockMath math="m^{ed} = m \cdot \bigl(m^{p-1}\bigr)^{k(q-1)} \equiv m \pmod p" />
                <p>である。同様にして、法 <InlineMath math="q" /> でも <InlineMath math="m^{ed} \equiv m" /> が成り立つ。<InlineMath math="p" /> と <InlineMath math="q" /> は異なる素数なので、中国剰余定理から、<InlineMath math="m^{ed} \equiv m \pmod{pq}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明で、<InlineMath math="p \mid m" /> の場合を別に扱っていることに注意してください。平文が、<InlineMath math="N" /> と互いに素でない場合でも、復号は成り立ちます。実際に確かめます。</p>

            <ContentBox type="example" title="Example 4.2-2 (平文と N が互いに素でない場合)">
                <p>Example 4.2-1 の鍵で、<InlineMath math="m = 61" />（<InlineMath math="p = 61" /> そのもの）を暗号化する。<InlineMath math="\gcd(61, 3233) = 61 \ne 1" /> である。</p>
                <p className="mt-2">暗号文は <InlineMath math="c = 61^{17} \bmod 3233 = 610" /> である。法 <InlineMath math="61" /> では <InlineMath math="c \equiv 0" />、法 <InlineMath math="53" /> では <InlineMath math="c \equiv 27" /> となる。復号の計算 <InlineMath math="610^{2753} \bmod 3233" /> は、法 <InlineMath math="61" /> で <InlineMath math="0" />、法 <InlineMath math="53" /> では <InlineMath math="27^{2753} \equiv 8" /> で、中国剰余定理により <InlineMath math="61" /> に戻る。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">鍵生成と計算量</h2>

            <p className="leading-relaxed">実際の RSA では、<InlineMath math="N" /> は 2048 ビット以上、<InlineMath math="e" /> と <InlineMath math="d" /> も同程度の大きさです。<InlineMath math="m^e" /> を、そのまま 2048 ビットの数を <InlineMath math="e" /> 回掛けて求めることは、<InlineMath math="e" /> が天文学的に大きいので、できません。しかし、繰り返し二乗法を使えば、掛け算の回数は、<InlineMath math="e" /> のビット数に比例する程度に抑えられます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-1 (繰り返し二乗法)">
                <p><InlineMath math="m^e \bmod N" /> は、<InlineMath math="O(\log e)" /> 回の乗算と剰余の計算で求められる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="e" /> の 2 進展開を <InlineMath math="\displaystyle e = \sum_{i=0}^{\ell} e_i 2^i" />（<InlineMath math="e_i \in \{0, 1\}" />、<InlineMath math="\ell = \lfloor \log_2 e \rfloor" />）とする。まず、<InlineMath math="m, m^2, m^4, \ldots, m^{2^\ell}" /> を、前の値を二乗することで、<InlineMath math="\ell" /> 回の二乗と剰余で順に求める。そして、<InlineMath math="e_i = 1" /> となる <InlineMath math="i" /> について、<InlineMath math="m^{2^i}" /> を掛け合わせれば、</p>
                <BlockMath math="m^e = \prod_{i : e_i = 1} m^{2^i}" />
                <p>が得られる。この掛け算は、高々 <InlineMath math="\ell" /> 回である。以上、合わせて <InlineMath math="2\ell = O(\log e)" /> 回の乗算と剰余で足りる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.2-3 (65 の 17 乗を 3233 で割った余り)">
                <p><InlineMath math="17 = 10001_2 = 2^4 + 2^0" /> である。<InlineMath math="65" /> を、順に二乗して法 3233 で割ると、</p>
                <BlockMath math="\begin{aligned} 65^2 &\equiv 992, \\ 65^4 &\equiv 992^2 \equiv 1232, \\ 65^8 &\equiv 1232^2 \equiv 1547, \\ 65^{16} &\equiv 1547^2 \equiv 789 \end{aligned}" />
                <p>となる。したがって、<InlineMath math="65^{17} = 65^{16} \cdot 65 \equiv 789 \cdot 65 = 51285 \equiv 2790 \pmod{3233}" /> である。4 回の二乗と 1 回の乗算で、17 乗が求まった。</p>
            </ContentBox>

            <p className="leading-relaxed">鍵生成の側では、秘密指数 <InlineMath math="d" /> を、公開指数 <InlineMath math="e" /> と <InlineMath math="\varphi(N)" /> から求める必要があります。これは、拡張ユークリッドの互除法で、効率よく計算できます。</p>

            <ContentBox type="proposition" title="Proposition 4.2-2 (秘密指数の計算)">
                <p><InlineMath math="\gcd(e, \varphi(N)) = 1" /> のとき、<InlineMath math="ed \equiv 1 \pmod{\varphi(N)}" /> を満たす <InlineMath math="d" /> は、拡張ユークリッドの互除法で、<InlineMath math="O(\log^2 \varphi(N))" /> 回のビット演算で求められる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>拡張ユークリッドの互除法は、<InlineMath math="\gcd(e, \varphi(N)) = 1" /> から、<InlineMath math="ex + \varphi(N) y = 1" /> を満たす整数 <InlineMath math="x, y" /> を出力する。割り算の反復の回数は、<InlineMath math="O(\log \varphi(N))" /> で、各ステップの計算は、ビット数に比例する程度の演算で足りる。この式の両辺を <InlineMath math="\varphi(N)" /> で割った余りを見ると、<InlineMath math="ex \equiv 1 \pmod{\varphi(N)}" /> なので、<InlineMath math="d = x \bmod \varphi(N)" /> とすればよい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この結果を、具体例で確かめます。</p>

            <ContentBox type="example" title="Example 4.2-4 (d = 2753 の計算)">
                <p><InlineMath math="17 d \equiv 1 \pmod{3120}" /> を、互除法で解く。</p>
                <BlockMath math="\begin{aligned} 3120 &= 183 \cdot 17 + 9, \\ 17 &= 1 \cdot 9 + 8, \\ 9 &= 1 \cdot 8 + 1 \end{aligned}" />
                <p>最後の式から逆にたどると、</p>
                <BlockMath math="1 = 9 - 8 = 9 - (17 - 9) = 2 \cdot 9 - 17 = 2 \cdot 3120 - 367 \cdot 17" />
                <p>となる。したがって、<InlineMath math="17 \cdot (-367) \equiv 1 \pmod{3120}" /> で、<InlineMath math="d \equiv -367 + 3120 = 2753" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">この節の内容について、補足を述べます。</p>

            <ContentBox type="remark" title="実際の鍵生成と、教科書的 RSA の限界">
                <p>実際の鍵生成では、巨大な素数 <InlineMath math="p, q" /> を、ランダムな奇数を選んで、素数判定（ミラー・ラビン法など）にかけて見つけます。素数定理から、1024 ビット前後の数のうち、素数の割合は 700 分の 1 ほどなので、数百回の試行で足ります。公開指数 <InlineMath math="e" /> には、<InlineMath math="e = 65537 = 2^{16} + 1" /> がよく使われます。2 進展開に 1 が 2 つしかないので、暗号化が高速になるからです。</p>
                <p className="mt-2">ここで構成したのは、乱数を使わない、決定的な暗号化です。Proposition 4.1-1 から、このままでは CPA 安全でないことが分かります。実用的な RSA 暗号には、平文に乱数を加えるパディングが、不可欠です。この点は、§4.3 以降で詳しく調べます。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、RSA 暗号の構成と、正確性の証明、効率的な計算方法を学びました。次の節では、RSA 暗号の安全性の根拠となる数学的な問題を整理し、素朴な RSA が持つ、具体的な弱点を見ます。</p>

            <ContentBox type="note" title="§4.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>RSA 暗号は、<InlineMath math="N = pq" /> と <InlineMath math="ed \equiv 1 \pmod{\varphi(N)}" /> から、<InlineMath math="c = m^e" />、<InlineMath math="m = c^d" /> と構成する（Definition 4.2-1）。</li>
                    <li>正確性は、法 <InlineMath math="p" /> と法 <InlineMath math="q" /> で別々に示し、中国剰余定理で合わせる。<InlineMath math="p \mid m" /> の場合も含めて成り立つ（Theorem 4.2-1）。</li>
                    <li>べき乗は、繰り返し二乗法で <InlineMath math="O(\log e)" /> 回の乗算で計算できる（Proposition 4.2-1）。</li>
                    <li>秘密指数 <InlineMath math="d" /> は、拡張ユークリッドの互除法で求まる（Proposition 4.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
